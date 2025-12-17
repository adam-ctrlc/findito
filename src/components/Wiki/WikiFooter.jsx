export default function WikiFooter({ lastUpdated = "Dec 17, 2025" }) {
  return (
    <footer className="pt-12 pb-6 border-t border-zinc-800/50 mt-12 text-sm text-zinc-600 flex justify-between">
      <a
        href="https://github.com/adam-ctrlc"
        target="_blank"
        className="hover:text-zinc-400"
      >
        Last updated: {lastUpdated}
      </a>
      <a
        href="https://github.com/adam-ctrlc"
        target="_blank"
        className="hover:text-zinc-400"
      >
        Edit this page
      </a>
    </footer>
  );
}
