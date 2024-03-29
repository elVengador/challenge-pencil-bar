import { Button } from "./components/Button";
import { IconIcon } from "./components/icons/IconIcon";

function App() {
  return (
    <main className="p-12 flex flex-col justify-center items-center">
      <h1 className="text-blue-400">title</h1>
      <Button>
        <IconIcon />
      </Button>
    </main>
  );
}

export default App;
