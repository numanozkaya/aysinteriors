-- Veritabanındaki metinlerden şapkalı harfleri (â î û) kaldırır.
-- Supabase Dashboard → SQL Editor'de bir kez çalıştırın.
update site_settings set value = translate(value, 'âÂîÎûÛ', 'aAiİuU') where value ~ '[âÂîÎûÛ]';

update profile set
  full_name = translate(full_name, 'âÂîÎûÛ', 'aAiİuU'),
  title     = translate(title,     'âÂîÎûÛ', 'aAiİuU'),
  short_bio = translate(short_bio, 'âÂîÎûÛ', 'aAiİuU'),
  long_bio  = translate(long_bio,  'âÂîÎûÛ', 'aAiİuU')
where concat(full_name, title, short_bio, long_bio) ~ '[âÂîÎûÛ]';

update projects set
  title       = translate(title,       'âÂîÎûÛ', 'aAiİuU'),
  description = translate(description, 'âÂîÎûÛ', 'aAiİuU')
where concat(title, description) ~ '[âÂîÎûÛ]';

update blog_posts set
  title   = translate(title,   'âÂîÎûÛ', 'aAiİuU'),
  excerpt = translate(excerpt, 'âÂîÎûÛ', 'aAiİuU'),
  content = translate(content, 'âÂîÎûÛ', 'aAiİuU')
where concat(title, excerpt, content) ~ '[âÂîÎûÛ]';
