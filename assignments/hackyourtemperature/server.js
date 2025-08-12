import app from "./app.js"

const PORT = process.env.PORT || 3000;
const HOSTNAME = process.env.HOSTNAME || "localhost"
app.listen(PORT, () => {
  console.log(`Server is running on http://${HOSTNAME}:${PORT}`);
});