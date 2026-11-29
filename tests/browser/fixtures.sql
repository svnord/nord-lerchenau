-- Example content for dynamic routes in the disposable browser-test database.
INSERT INTO teams (name, slug, sport, category)
VALUES ('U19 Junioren', 'typografie-test', 'fussball', 'junioren')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO posts (title, slug, published_at, body)
VALUES ('Nachwuchs beim SV Nord', 'typografie-test', now(),
  '{"root":{"children":[{"type":"paragraph","version":1,"children":[{"type":"text","version":1,"text":"Das Training beginnt am Samstag."}]}],"type":"root","version":1}}')
ON CONFLICT (slug) DO NOTHING;
