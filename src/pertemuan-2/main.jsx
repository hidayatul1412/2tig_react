import { createRoot } from "react-dom/client";
import HelloWorld from "./HelloWorld";
import GretingBinjai from "./GretingBinjai";
import Container from "./Container";
import "./custom.css";

createRoot(document.getElementById("root")).render(
  <>
    <div>
      <Container>
        <HelloWorld />
      </Container>
      {/* <GretingBinjai/> */}
    </div>
  </>
);
