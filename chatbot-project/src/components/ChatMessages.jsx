import { useEffect, useRef } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

function ChatMessages({ chatMessages }) {
  /* automatically save an HTML element from component
  ref = container with special React features */
  const chatMessagesRef = useRef(null);

  /* run function when component is created and updated 
  dependency array controls when useEffect runs [] = only run once, when created
  [chatMessages] runs after chatMessages changes */
  useEffect(() => {
    let containerElem = chatMessagesRef.current;
    if (containerElem) {
      /* scrollTop how far from the top, scrollHeight entire height of scrollbar */
      containerElem.scrollTop = containerElem = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div className="chat-messages-container"
    ref={chatMessagesRef}>
      {/* Convert messages array into components*/}
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;