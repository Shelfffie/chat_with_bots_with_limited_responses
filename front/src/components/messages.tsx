import { useEffect, useRef } from "react";
import { useChat } from "../hooks/use-chat";

export default function Chat({
  botName,
  chat,
}: {
  botName: string | null;
  chat: ReturnType<typeof useChat>;
}) {
  const messagesScrollRef = useRef<HTMLUListElement | null>(null);
  const { inputRef, sendMsg, messages, typing } = chat;

  useEffect(() => {
    if (messagesScrollRef.current) {
      messagesScrollRef.current.scrollTop =
        messagesScrollRef.current.scrollHeight;
    }
    inputRef.current?.focus();
  }, [messages]);

  return (
    <div className="flex flex-col justify-center align-center w-full gap-10 bg-zinc-800">
      {botName === null ? (
        <div className="text-center"> Оберіть користувача для спілкування</div>
      ) : (
        <div className="flex flex-col justify-center w-full h-screen p-5">
          <ul
            className="w-full min-h-[80%] flex flex-col p-10 gap-5 rounded-t-lg bg-neutral-700 overflow-y-auto"
            ref={messagesScrollRef}
          >
            {messages?.length === 0 ? (
              <h1 className="flex h-full w-full items-center justify-center text-2xl ">
                Повідомлень поки не надіслано
              </h1>
            ) : (
              messages.map((msg, i) => (
                <li
                  key={i}
                  className={`relative break-words break-all max-w-120 min-w-10 w-fit p-1 rounded-lg
                  ${
                    msg.type === "user"
                      ? `self-end border-green-900 border-5 rounded-l-lg bg-green-900 after:absolute after:bottom-[-5.5px] after:-right-3 after:w-0 after:h-0 after:border-t-25 after:border-b-3 after:rounded-b-lg after:border-t-transparent after:border-b-transparent after:border-l-17 after:border-l-green-900`
                      : `self-start border-cyan-900 border-5 rounded-r-lg  bg-cyan-900 after:absolute after:bottom-[-5.5px] after:-left-3 after:w-0 after:h-0 after:border-t-25 after:border-b-3 after:rounded-b-lg after:rounded-t-lg after:border-t-transparent after:border-b-transparent after:border-r-17 after:border-r-cyan-900 `
                  }`}
                >
                  <p>{msg.message}</p>
                </li>
              ))
            )}
            <p className="relative break-words break-all max-w-120 min-w-10 w-fit p-1 rounded-lg self-start border-0 mt-auto">
              {typing?.text}
            </p>
          </ul>
          <div className="flex flex-row h-20 border-5 border-neutral-700 rounded-b-lg">
            <input
              type="text"
              className="flex-1 h-15 rounded-b-lg p-2 font-base bg-neutral-800  outline-0 cursor-text"
              ref={inputRef}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMsg();
                }
              }}
              placeholder="Введіть повідомленя..."
            />
            <button
              onClick={sendMsg}
              className="w-20 text-4xl bg-neutral-800 transition-all duration-300 hover:text-5xl"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
