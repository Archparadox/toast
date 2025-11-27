import React from 'react';

const useEscape = (callback) => {
  React.useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.code === "Escape") {
        callback();
      }
    };

    window.addEventListener("keydown", handleEscapeKey);

    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);
};

export default useEscape;
