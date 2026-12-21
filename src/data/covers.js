// Anteprima di ogni progetto, usata da schede, homepage e pagina di dettaglio.
// Chiave: slug di /projects/[slug]. `bg` riempie lo sfondo attorno alle schermate di telefono.
const cover = (path, width, height, bg = '#ebece3') => ({ src: `/projects/${path}`, width, height, bg });

export const covers = {
  aerides: cover('aerides/22-event-detail-full-raid-owner.webp', 1440, 900),
  'runebog-gm': cover('runebog/map.jpg', 1000, 633),
  weirder: cover('weirder/box-with-lid.webp', 1440, 860),
  matchday: cover('matchday/fixtures.png', 1000, 633),
  covershift: cover('covershift/schedule.png', 1280, 720),
  attestia: cover('attestia/summary.webp', 1360, 900),
  livepoll: cover('livepoll/poll.webp', 768, 748),
  vagabondando: cover('vagabondando/home.jpg', 1000, 633),
  manpietro: cover('manpietro/catalog-player.webp', 1440, 900),
  manabikai: cover('manabikai/home.webp', 1440, 900),
  famulus: cover('famulus/table.webp', 720, 1280, '#e9e3d4'),
  'chi-porta': cover('chi-porta/dinner.webp', 720, 1558, '#f0d9cc'),
  gymcard: cover('gymcard/session.webp', 720, 1600, '#cfe3d6'),
  qrinventory: cover('qrinventory/containers.webp', 720, 1558, '#e5dfd2'),
  studybuddy: cover('studybuddy/concept-map.jpg', 1200, 750),
  'ordonselli-info': cover('ordonselli-info/home.webp', 1440, 900),
  'do-sta': cover('do-sta/item.webp', 720, 1218, '#1b2a26'),
  'time-to-fight': cover('time-to-fight/replay.webp', 1440, 810),
  'full-studio': cover('full-studio/player.webp', 1440, 900),
  'ai-lecture-studio': cover('ai-lecture-studio/video.webp', 1440, 900),
  blueberry: cover('blueberry/queue-dark.webp', 1240, 820),
  'diario-kh': cover('diario-kh/diario.webp', 540, 1200, '#26324a'),
  'pokehome-organizer': cover('pokehome/box.webp', 1100, 900),
  'security-log-analysis': cover('security-log/charts.webp', 1600, 1276),
  'ntsb-aviation-safety': cover('ntsb-aviation-safety/dashboard.webp', 1600, 897),
  'customer-churn': cover('customer-churn/dashboard.webp', 1362, 898),
  'sql-northwind': cover('sql-northwind/charts.webp', 1600, 1091),
  'ecommerce-sales': cover('ecommerce-sales/charts.webp', 1600, 1124),
};
