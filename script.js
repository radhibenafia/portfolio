/* Pour ajouter un lien de vérification (Credly, IBM, ANETI…), renseigne le champ "link". */
var CERTS = [
  { t: "Data Fundamentals", s: "SkillsBuild", d: "Nov 2026", p: "Science et analyse des données, statistiques, modélisation et visualisation, SQL, MongoDB, Redis et Watson Studio.", link: "" },
  { t: "Data Literacy", s: "SkillsBuild", d: "Nov 2026", p: "Lire, interpréter et communiquer les données pour appuyer la prise de décision.", link: "" },
  { t: "Getting Started with Data", s: "SkillsBuild", d: "Nov 2026", p: "Collecte, nettoyage et exploitation des données.", link: "" },
  { t: "Make Agentic AI Work for You", s: "SkillsBuild", d: "Nov 2026", p: "Agents IA autonomes pour automatiser des tâches et gagner en productivité.", link: "" },
  { t: "Machine Learning Methods and Tools", s: "SkillsBuild", d: "Nov 2026", p: "Construire, entraîner et évaluer des modèles prédictifs.", link: "" },
  { t: "Data Analytics for Machine Learning", s: "SkillsBuild", d: "Nov 2026", p: "Préparer et explorer les données pour améliorer les modèles.", link: "" },
  { t: "Supervised Learning Methods", s: "SkillsBuild", d: "Nov 2026", p: "Classification et régression à partir de données étiquetées.", link: "" },
  { t: "Natural Language Processing", s: "SkillsBuild", d: "Nov 2026", p: "Analyse et exploitation de données textuelles.", link: "" },
  { t: "Unsupervised Learning Methods", s: "SkillsBuild", d: "Déc 2026", p: "Clustering, réduction de dimensionnalité et détection de structures cachées.", link: "" },
  { t: "Big Data 101 (BD0101EN)", s: "Cognitive Class", d: "Nov 2026", p: "Concepts, enjeux et technologies d’analyse de grands volumes de données.", link: "" },
  { t: "Hadoop 101 (BD0111EN)", s: "Cognitive Class", d: "Déc 2026", p: "Écosystème Hadoop : HDFS, MapReduce et principaux outils associés.", link: "" },
  { t: "Spark fundamentals (BD0111EN)", s: "Cognitive Class", d: "Déc 2026", p: "spark fundamentals", link: "" },
  { t: "Docker", s: "Cognitive Class", d: "Déc 2026", p: "Docker", link: "" },
  { t: " Introduction to Java Spring Framework 101", s: "Simplilearn", d: "Déc 2026", p: "Introduction to Java Spring Framework 101", link: "" },
  { t: "Getting Started with Java Hibernate Basics", s: "Simplilearn", d: "Déc 2026", p: "Getting Started with Java Hibernate Basics", link: "" },
  { t: "Kafka spring boot ", s: "Simplilearn", d: "Déc 2026", p: "Introduction to Kafka with Spring Boot", link: "" },
  { t: "MERN SATCK  ", s: "Simplilearn", d: "Déc 2026", p: "mern stack", link: "" },
  { t: "EXPRESS JS  ", s: "Simplilearn", d: "Déc 2026", p: "EXPRESS JS", link: "" },
  { t: "React  ", s: "Simplilearn", d: "Déc 2026", p: "React", link: "" },
  { t: "Intelligence Artificielle (AI)", s: "aneti", d: "Mars 2026", p: "Formation ANETI en intelligence artificielle : machine learning, deep learning, Big Data (Hadoop, Spark, Kafka) et cybersécurité appliquée à l’IA.", link: "" }
];

var SKILLS = {
  "IA et Big Data": ["Machine Learning", "Deep Learning", "TensorFlow.js", "Apache Spark", "Hadoop", "Hive", "Kafka", "Cassandra", "HBase", "RabbitMQ", "Watson Studio", "Weka", "MapReduce", "NiFi", "HDFS"],
  "Langages": ["Python", "Java", "C", "C#", "JavaScript", "TypeScript"],
  "Web": ["HTML", "CSS", "React.js", "Angular", "Vue.js", "Node.js", "Express.js", "ASP.NET", "Spring Boot", "Bootstrap", "REST API"],
  "Mobile": ["React Native", "Kotlin Android"],
  "Bases de données": ["MongoDB", "PostgreSQL", "SQL", "Firebase", "Firestore", "Redis", "Supabase"],
  "Cloud et DevOps": ["Azure", "Docker", "CI/CD", "Git", "GitHub"],
  "Sécurité": ["JWT", "Chiffrement des données", "Sécurisation des API"],
  "Données": ["Analyse de données", "Analyse statistique", "Visualisation"]
};

/* Certifications */
var list = document.getElementById("certs");
CERTS.forEach(function (c) {
  var li = document.createElement("li");
  li.className = "cert";
  li.dataset.src = c.s;
  var h = document.createElement("h3"); h.textContent = c.t;
  var m = document.createElement("div"); m.className = "meta";
  m.textContent = (c.s === "aneti" ? "ANETI" : "IBM " + c.s) + " · " + c.d;
  var p = document.createElement("p"); p.textContent = c.p;
  li.append(h, m, p);
  if (c.link) {
    var a = document.createElement("a");
    a.className = "verify"; a.href = c.link; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Vérifier le certificat";
    li.append(a);
  }
  list.append(li);
});

/* Filtres */
document.querySelectorAll(".filters button").forEach(function (b) {
  b.addEventListener("click", function () {
    document.querySelectorAll(".filters button").forEach(function (x) {
      x.setAttribute("aria-pressed", x === b);
    });
    document.querySelectorAll(".cert").forEach(function (c) {
      c.classList.toggle("hidden", b.dataset.f !== "all" && c.dataset.src !== b.dataset.f);
    });
  });
});

/* Compétences */
var sk = document.getElementById("skills");
Object.keys(SKILLS).forEach(function (k) {
  var box = document.createElement("div"); box.className = "skill";
  var h = document.createElement("h3"); h.textContent = k;
  var ul = document.createElement("ul"); ul.className = "tags";
  SKILLS[k].forEach(function (s) {
    var li = document.createElement("li"); li.textContent = s; ul.append(li);
  });
  box.append(h, ul);
  sk.append(box);
});

/* Compteur : seulement les certifications IBM */
document.getElementById("n-certs").textContent = CERTS.filter(function (c) { return c.s !== "aneti"; }).length;

/* Thème clair / sombre */
document.getElementById("theme").addEventListener("click", function () {
  var root = document.documentElement;
  var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
});
