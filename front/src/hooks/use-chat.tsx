import { useEffect, useState, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import useDebounce from "./use-debounce";

interface Message {
  type: string;
  message: string;
}

interface UseChatProps {
  botName: string | null;
}

export function useChat({ botName }: UseChatProps) {
  const [messagesByUser, setMessagesByUser] = useState<
    Record<string, Message[]>
  >({});
  const socketRef = useRef<Socket | null>(null);
  const [typing, setTyping] = useState<{
    dots: number;
    text: string | null;
    isTyping: boolean;
    botName: string | null;
  }>({
    dots: 0,
    text: null,
    isTyping: false,
    botName: null,
  });
  const [unreaded, setUnreaded] = useState<Record<string, number>>({});
  const inputRef = useRef<HTMLInputElement | null>(null);
  const botNameRef = useRef<string | null>(null);
  const debouncedMsg = useDebounce(messagesByUser, 500);

  const setMessages = (botName: string, type: string, message: string) => {
    setMessagesByUser((prev) => {
      const newMsg = {
        ...prev,
        [botName]: [...(prev[botName] || []), { type, message }],
      };

      return newMsg;
    });
  };

  const messages = botName ? messagesByUser[botName] || [] : [];

  const setBotTyping = (
    dots: number,
    text: string | null,
    value: boolean,
    botName: string | null
  ) => {
    setTyping({ dots, text, isTyping: value, botName });
  };

  useEffect(() => {
    const savedChat = localStorage.getItem("messages");
    if (!savedChat) return;
    try {
      setMessagesByUser(JSON.parse(savedChat));
    } catch (err) {
      console.error("Не вдалося завантажити збережені діалоги:", err);
    }
  }, []);

  useEffect(() => {
    if (!typing.isTyping) return;
    const interval: ReturnType<typeof setInterval> = setInterval(
      () =>
        setTyping((prev) => {
          const nextDots = prev.dots === 3 ? 0 : prev.dots + 1;
          return {
            ...prev,
            dots: nextDots,
            text: `${prev.botName} друкує повідомлення${".".repeat(nextDots)}`,
          };
        }),
      300
    );
    return () => clearInterval(interval);
  }, [typing.isTyping]);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(debouncedMsg));
  }, [debouncedMsg]);

  useEffect(() => {
    socketRef.current = io("http://localhost:5000");
    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    const s = socketRef.current;
    if (!s) return;

    const handleBotReply = (data: {
      type: string;
      botName: string;
      message: string;
    }) => {
      if (data.type === "typing") {
        setTyping((prev) => ({
          ...prev,
          text: data.botName + " друкує повідомлення",
          isTyping: true,
          botName: data.botName,
        }));
      } else if (data.type === "botReply") {
        setBotTyping(0, null, false, null);
        setMessages(data.botName, data.type, data.message);
        if (data.botName !== botNameRef.current) {
          setUnreaded((prev) => ({
            ...prev,
            [data.botName]: (prev[data.botName] || 0) + 1,
          }));
        }
      }
    };

    s.on("botReply", handleBotReply);
    s.on("error", console.error);

    return () => {
      s.off("botReply", handleBotReply);
      s.off("error", console.error);
    };
  }, []);

  useEffect(() => {
    if (!botName || !socketRef.current) return;

    socketRef.current.emit("join", botName);
    botNameRef.current = botName;
    setBotTyping(0, null, false, null);
    setUnreaded((prev) => {
      const copy = { ...prev };
      delete copy[botName];
      return copy;
    });
  }, [botName]);

  const sendMsg = useCallback(() => {
    const s = socketRef.current;
    if (!s || !botName) return;
    const msg = inputRef.current?.value ?? "";
    if (!msg.trim()) return;

    s.emit("chatMessage", msg, botName);

    setMessages(botName, "user", msg);

    if (inputRef.current) inputRef.current.value = "";
  }, [botName]);

  return {
    inputRef,
    sendMsg,
    messages,
    typing,
    unreaded,
  };
}
