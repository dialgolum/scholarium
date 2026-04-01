fetch("http://127.0.0.1:8080/api/facilities/1", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Test", type: "Room", status: "Available", capacity: 10, id: 1 })
}).then(async res => {
  console.log("Status:", res.status);
  const text = await res.text();
  console.log("Body:", text);
}).catch(err => console.log("Error:", err));
