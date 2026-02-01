import app from "./app";
import "dotenv/config";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Vitalix API corriendo en puerto ${PORT}`);
});