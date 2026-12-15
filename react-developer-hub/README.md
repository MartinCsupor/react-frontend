10.

· Magyarázd el, miért nem tiszta a komponens és mi történhet újrarendereléskor.

Megváltoztatja a változót renderelés után emiatt nem tiszta, újrarendereléskor a counterhez megint hozzáad 1-et.

· Alakítsd át: a sorszám propként érkezzen

function StudentCard({ name, counter }) {

return <div><h2>{name}</h2><p>Sorszám: {counter}</p></div>;

}

· Ne módosítsd közvetlenül a students és projects tömböket rendereléskor.
