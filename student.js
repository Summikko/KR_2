function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function link(label, url) {
  const anchor = element("a", label);
  anchor.href = url;
  return anchor;
}

function personCard(person) {
  const card = element("article");
  card.className = "person";
  if (person.photo) {
    const portrait = element("img");
    portrait.src = person.photo;
    portrait.alt = person.name;
    card.append(portrait);
  } else {
    const placeholder = element("div", "НК");
    placeholder.className = "portrait-placeholder";
    placeholder.setAttribute("aria-label", "Место для фотографии Никиты Киселёва");
    card.append(placeholder);
  }
  const details = element("div");
  const role = element("p", person.role);
  role.className = "meta";
  details.append(role, element("h3", person.name), link(person.email, "mailto:" + person.email));
  const links = element("ul");
  for (const item of person.links) {
    const row = element("li");
    row.append(link(item.label, item.url));
    links.append(row);
  }
  details.append(links);
  card.append(details);
  return card;
}

document.querySelector("#student-card").append(personCard(profile.student));
const program = profile.program;
document.querySelector("#program-details").append(
  element("h3", program.name),
  element("p", program.description),
  element("p", program.campus),
  link("Программа на сайте ВШЭ", program.url)
);
for (const person of profile.staff) {
  document.querySelector("#team-cards").append(personCard(person));
}
