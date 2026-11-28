import assert from 'node:assert/strict';
import test from 'node:test';
import { isLatestSchoolNews, parseSchoolNews } from '../../server/schoolNews.js';

test('official news parser sorts dates, deduplicates and keeps direct article URLs', () => {
 const html = `
   <a href="latestnews_single.php?id=10"><span>行政公告</span><time>2026.11.25</time>Earlier notice</a>
   <a href="latestnews_single.php?id=12"><span>焦點新聞</span><time>2026.11.27</time>Latest story</a>
   <a href="latestnews_single.php?id=12&amp;lang=zh_TW">焦點新聞 2026.11.27 Latest story</a>
   <a href="latestnews_single.php?id=13">行政公告 2026.02.30 Invalid date</a>
   <a href="https://example.test/latestnews_single.php?id=99">行政公告 2026.11.28 External</a>`;
 const results = parseSchoolNews(html);
 assert.deepEqual(results.map(row=>row.publishedOn),['2026-11-27','2026-11-25']);
 assert.equal(results[0].url,'https://www2.stu.edu.tw/latestnews_single.php?id=12');
 assert.equal(results[0].title,'Latest story');
});

test('general news routes to the feed while private and specialized queries retain their paths', () => {
 assert.equal(isLatestSchoolNews('What’s the latest school news?'),true);
 assert.equal(isLatestSchoolNews('Any new announcements?'),true);
 assert.equal(isLatestSchoolNews('樹德最新公告'),true);
 assert.equal(isLatestSchoolNews('What are my course announcements?'),false);
 assert.equal(isLatestSchoolNews('What are the latest tuition announcements?'),false);
});
