const TypingIndicator = () => {
   return (
      <div className="flex gap-1 px-3 py-3 rounded-xl bg-gray-100 self-start">
         <div className="px-3 py-1 rounded-xl bg-gray-100 text-black self-start animate-pulse">
            Bot is typing...
         </div>
      </div>
   );
};

export default TypingIndicator;
