import ButtonGroupTask from "./app/ButtonGroupTask";
import ChartTask from "./app/ChartTask";
import Container from "@mui/material/Container";

function App() {
  return (
    <Container>
      <ButtonGroupTask />
      <hr style={{ margin: "40px 0" }} />
      <ChartTask />
    </Container>
  );
}

export default App;
