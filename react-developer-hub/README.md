#10.

· Magyarázd el, miért nem tiszta a komponens és mi történhet újrarendereléskor.

Megváltoztatja a változót renderelés után emiatt nem tiszta, újrarendereléskor a counterhez megint hozzáad 1-et.

· Alakítsd át: a sorszám propként érkezzen

function StudentCard({ name, counter }) {

return <div><h2>{name}</h2><p>Sorszám: {counter}</p></div>;

}

· Ne módosítsd közvetlenül a students és projects tömböket rendereléskor.

A map(), filter() és length metódusok nem változtatják az eredeti tömböket.

#11.

Rajzold le a saját komponensfádat, majd válaszolj:

/public/images/komponensfa.png

Mi a gyökérkomponens?

Az App.jsx

Ki listázza a tanulókat?

A StudentList.jsx

Ki jelenít meg egy tanulót?

A StudentCard.jsx

Miért külön komponens a SkillBadge?

Több skill is van így nem kell mindet külön megformálni

Mely elemek újrahasznosíthatók?

Az összes komponensnek újrahasznosíthatónak kell.

Hogyan jutnak el a propok a StudentCardhoz?

A StudentListbe beimportoljuk a student.js-ben lévő tömböt és a tömbön végigmenve adjuk át a StudentCard-nak az adatokat.
