const ids = [
  "photo-1544816155-12df9643f363",
  "photo-1488646953014-85cb44e25828",
  "photo-1588850561407-ed78c282e89b",
  "photo-1575428652377-a2d80e2277fc",
  "photo-1530610476181-d83430b64dcd",
  "photo-1583485088034-697b5bc54ccd",
  "photo-1535585209827-a15fcdbc4c2d",
  "photo-1583511655857-d19b40a7a54e",
  "photo-1570172619644-dfd03ed5d881",
  "photo-1608248597359-00918c8e5454",
  "photo-1522337360788-8b13dee7a37e",
  "photo-1570303345338-e1f0eddf4946",
  "photo-1596461404969-9ae70f2830c1",
  "photo-1589396575653-c09c794ff6a6",
  "photo-1517256064527-09c73fc73e38",
  "photo-1507652313519-d4e9174996dd",
  "photo-1495474472287-4d71bcdd2085",
  "photo-1551024709-8f23befc6f87",
  "photo-1595950653106-6c9ebd614d3a",
  "photo-1533867617858-e7b97e060509",
  "photo-1541140532154-b024d705b909",
  "photo-1523348837708-15d4a09cfac2",
  "photo-1509440159596-0249088772ff",
  "photo-1522335789203-aabd1fc54bc9",
  "photo-1524805444758-089113d48a6d",
];

console.log("Checking " + ids.length + " unique photo IDs...");
let ok = 0;
let fail = 0;
for (const id of ids) {
  try {
    const res = await fetch("https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=400&q=80", { method: "HEAD" });
    if (res.ok) {
      ok++;
    } else {
      console.log("FAIL:", id, res.status);
      fail++;
    }
  } catch (e) {
    console.log("ERR:", id, e.message);
    fail++;
  }
}
console.log("Result: OK=" + ok + ", FAIL=" + fail);
