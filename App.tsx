import { usePath } from "./utils/use-client-router";
import { TasksPage } from "./pages/tasks";
import { TaskDetailPage } from "./pages/task-detail";
import { LoginPage } from "./pages/login";
import { SettingsPage } from "./pages/settings";

function App({ ssrPath }: { ssrPath?: string }) {
  const path = usePath(ssrPath);

  if (path.startsWith("/settings")) {
    return <SettingsPage />;
  }

  if (path.startsWith("/task-detail")) {
    return <TaskDetailPage />;
  }

  switch (path) {
    case "/login":
      return <LoginPage />;
    default:
      return <TasksPage />;
  }
}

export default App;

