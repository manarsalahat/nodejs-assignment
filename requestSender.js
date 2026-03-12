import http from "http";

http.get("http://localhost:3000/api", (res) => {

  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {

    try {
      const parsed = JSON.parse(data);
      console.log("Name:", parsed.name);
      console.log("Student ID:", parsed.id);
    } catch (error) {
      console.error("Error parsing JSON:", error.message);
    }

  });

}).on("error", (err) => {
  console.error("Request error:", err.message);
});