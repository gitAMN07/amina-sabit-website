pages = {
 "index": ("home", "Amina Sabit - a walkable timeline", "Personal website of Amina Sabit, 3rd-year Information Systems student at KBTU, Almaty."),
 "education": ("education", "Education - Amina Sabit", "KBTU, Information Systems, school-lyceum in Karaganda and completed subjects."),
 "activities": ("activities", "Chess, teaching and achievements - Amina Sabit", "Hobbies, achievements and extracurricular activities of Amina Sabit."),
 "projects": ("projects", "Projects - Amina Sabit", "Projects and evidence of skills."),
 "plans": ("plans", "Future plans - Amina Sabit", "Study and career plans: becoming a cybersecurity specialist."),
 "contact": ("contact", "Contact and privacy - Amina Sabit", "How to contact Amina Sabit and how this website treats your data."),
 "404": ("notfound", "Room not found - Amina Sabit", "This page does not exist."),
}
tpl = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="author" content="Amina Sabit">
  <meta name="theme-color" content="#e9e4da">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{title}">
  <meta property="og:locale" content="en_GB">
  <link rel="alternate" hreflang="kk" href="{file}?lang=kk">
  <link rel="alternate" hreflang="ru" href="{file}?lang=ru">
  <link rel="alternate" hreflang="en" href="{file}?lang=en">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap">
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body data-page="{page}">
  <div id="site-header" class="site-header" role="banner"></div>
  <main id="main" class="site-main" tabindex="-1">
    <noscript><p class="lead">This website needs JavaScript to show its content. / Сайт жұмыс істеуі үшін JavaScript қажет. / Для работы сайта нужен JavaScript.</p></noscript>
  </main>
  <footer id="site-footer" class="site-footer"></footer>
  <script src="assets/js/content.js"></script>
  <script src="assets/js/app.js"></script>
</body>
</html>
"""
for f,(p,t,d) in pages.items():
    open(f+".html","w",encoding="utf-8").write(tpl.format(title=t,desc=d,page=p,file=f+".html"))
