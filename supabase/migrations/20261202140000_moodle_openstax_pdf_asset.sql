-- Allow the OpenStax textbook PDF referenced by two owned Moodle courses.
alter table public.moodle_library_assets
  drop constraint moodle_library_assets_source_url_check,
  add constraint moodle_library_assets_source_url_check check (
    length(source_url) <= 4000
    and (
      source_url like 'https://dtm.stu.edu.tw/pluginfile.php/%'
      or (
        source_url = 'https://assets.openstax.org/oscms-prodcms/media/documents/Introductory_Business_Statistics_2e_-_WEB.pdf'
        and filename = 'Introductory_Business_Statistics_2e_-_WEB.pdf'
      )
      or (source_url = 'https://global.sharp/corporate/info/rd/tj3/pdf/12.pdf' and filename = '12.pdf')
      or (
        (source_url ~ '^https://docs[.]google[.]com/file/d/[A-Za-z0-9_-]{10,200}/preview$'
          or source_url ~ '^https://drive[.]google[.]com/file/d/[A-Za-z0-9_-]{10,200}/(preview|view([?]usp=(sharing|drive_link))?)$')
        and filename ~* '[.](pdf|csv|odt|pptx|zip|ppt|sql|jpe?g)$'
      )
      or (
        source_url ~ '^https://docs[.]google[.]com/presentation/d/[A-Za-z0-9_-]{10,200}/edit$'
        and filename ~* '[.]pptx$'
      )
      or (
        source_url ~ '^https://docs[.]google[.]com/document/d/[A-Za-z0-9_-]{10,200}/edit([?]usp=(sharing|drive_link)&ouid=[0-9]{1,30}&rtpof=true&sd=true)?$'
        and filename ~* '[.]docx$'
      )
    )
  );
