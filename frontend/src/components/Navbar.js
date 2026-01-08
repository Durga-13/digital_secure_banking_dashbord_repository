import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white dark:bg-slate-900 shadow">
      <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
        Dashboard
      </h1>
      <ThemeToggle />
    </header>
  );
}
