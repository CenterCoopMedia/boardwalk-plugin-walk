// Lists the five newest public posts of one category through Boardwalk's message channel.
const CATEGORY = "NJ PBS News with Rob Nelson";
const status = document.querySelector("#status");
const stories = document.querySelector("#stories");
const nonce = document.querySelector('meta[name="boardwalk-nonce"]').content;
const { port1, port2 } = new MessageChannel();
const waiting = new Map();
let calls = 0;

port1.onmessage = ({ data }) => {
  waiting.get(data.id)?.(data);
  waiting.delete(data.id);
};

function call(method, params = {}) {
  calls += 1;
  const id = String(calls);
  return new Promise((resolve) => {
    waiting.set(id, resolve);
    port1.postMessage({ id, method, params });
  });
}

function storyRow(item) {
  const row = document.createElement("li");
  const title = document.createElement("h2");
  title.textContent = item.title;
  const date = document.createElement("time");
  date.dateTime = item.publishedAt;
  date.textContent = new Date(item.publishedAt).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/New_York",
  });
  row.append(title, date);
  if (item.summary) {
    const summary = document.createElement("p");
    summary.textContent = item.summary;
    row.append(summary);
  }
  return row;
}

window.parent.postMessage({ type: "boardwalk:ready", hostApi: "2026-12", nonce }, "*", [port2]);

const reply = await call("content.list", { type: "post", category: CATEGORY, limit: 5 });
if (reply.ok) {
  stories.replaceChildren(...reply.result.items.map(storyRow));
  status.textContent = reply.result.items.length ? "" : "No public posts in this section yet.";
} else {
  status.textContent = "Boardwalk could not list the posts. Close this screen and open it again.";
}
call("ui.resize", { height: Math.ceil(document.querySelector("main").getBoundingClientRect().height) });
