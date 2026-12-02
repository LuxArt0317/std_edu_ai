import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import type { ImportedCourse } from '../../../../server/local-dtm/store.js';
import { categories } from './catalog';
import { requestImportedMoodle } from './ImportedMoodle';
import { termLabel, type DtmTranslate } from './locale';

const universityCatalog = 'https://dtm.stu.edu.tw/course/index.php';

function normalize(value: string) {
  return value.normalize('NFKC').toLocaleLowerCase();
}

export function findCatalogCourses(courses: ImportedCourse[], query: string, term: string, t: DtmTranslate) {
  const words = normalize(query.trim()).split(/\s+/u).filter(Boolean);
  return courses.filter(course => {
    if (term && course.term !== term) return false;
    const fields = [course.title, course.code, course.instructor, course.term, termLabel(course.term,t)].map(normalize);
    return words.every(word => fields.some(field => field.includes(word)));
  });
}

export function DtmCourseCatalog({userId, category, initialSearch = '', t}: {userId: string; category?: string; initialSearch?: string; t: DtmTranslate}) {
  const selected = categories.find(([, , id]) => String(id) === category && id !== 1);
  const [term, setTerm] = useState<string>(selected?.[0] ?? '');
  const [search, setSearch] = useState(initialSearch);
  const [revision, setRevision] = useState(0);
  const [snapshot, setSnapshot] = useState<{userId: string; revision: number; courses: ImportedCourse[] | null}>();

  useEffect(() => {
    const controller = new AbortController();
    function complete(courses: ImportedCourse[] | null) {
      if (!controller.signal.aborted) setSnapshot({userId, revision, courses});
    }
    void requestImportedMoodle(userId, '/api/affairs-data?scope=dtm-library&view=courses', controller.signal)
      .then(data => complete(data.enabled && Array.isArray(data.courses) ? data.courses : null))
      .catch(() => complete(null));
    return () => controller.abort();
  }, [userId, revision]);

  const active = snapshot?.userId === userId && snapshot.revision === revision ? snapshot : undefined;
  const terms = [...new Set([...(active?.courses?.map(course => course.term).filter(Boolean) ?? []), ...(selected ? [selected[0]] : [])])]
    .sort((a,b) => b.localeCompare(a,'zh-TW',{numeric:true}));
  const courses = findCatalogCourses(active?.courses ?? [], search, term, t);
  const activeCategory = categories.find(([label, , id]) => id !== 1 && label === term);
  return <>
    <h1>{t('課程類別', 'Course catalog')}</h1>
    <section className="dtm-card" aria-labelledby="dtm-catalog-title">
      <h2 id="dtm-catalog-title">{t('我的已儲存課程','My saved courses')}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1">{t('搜尋課程','Search courses')}
          <input type="search" className="rounded border px-3 py-2" maxLength={160} value={search}
            placeholder={t('名稱、代碼或教師','Name, code, or instructor')} onChange={event => setSearch(event.target.value)} />
        </label>
        <label className="grid gap-1">{t('學期','Semester')}
          <select className="rounded border px-3 py-2" value={term} onChange={event => setTerm(event.target.value)}>
            <option value="">{t('所有學期','All semesters')}</option>
            {terms.map(value => <option key={value} value={value}>{termLabel(value,t)}</option>)}
          </select>
        </label>
      </div>
      {!active ? <p role="status" className="mt-3">{t('載入課程中…','Loading courses…')}</p> : !active.courses
        ? <p role="alert" className="mt-3">{t('無法載入課程。','Could not load courses.')} <Button type="button" size="sm"
          variant="outline" onClick={() => setRevision(value => value + 1)}>{t('重試','Retry')}</Button></p>
        : <>
          <p className="mt-3" role="status">{courses.length} {t('門符合的課程','matching courses')}</p>
          {!courses.length ? <p>{t('沒有符合的已儲存課程。','No saved courses match.')}</p>
            : <ul className="divide-y">
              {courses.map(course => <li key={course.id} className="py-3">
                <Link className="font-semibold break-words" to={'/dtm/course/import-' + encodeURIComponent(course.id)}>{course.title}</Link>
                <div>{[course.code, course.term && termLabel(course.term,t), course.instructor].filter(Boolean).join(' · ')}</div>
              </li>)}
            </ul>}
        </>}
      <p className="mt-3"><a href={universityCatalog + (activeCategory ? '?categoryid=' + activeCategory[2] : '')} target="_blank" rel="noopener noreferrer">
        {t('開啟校方 Moodle 課程目錄','Open the university Moodle catalog')}
      </a></p>
    </section>
  </>;
}
