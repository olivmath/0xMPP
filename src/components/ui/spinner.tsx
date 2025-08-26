import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const Spinner = ({ className, size = "default", ...props }) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    default: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-12 h-12"
  };

  return (
    <motion.div
      className={cn(
        "inline-block border-2 border-current border-t-transparent rounded-full",
        sizeClasses[size],
        className
      )}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }}
      {...props}
    />
  );
};

const LoadingSpinner = ({ className, text = "Carregando...", ...props }) => {
  return (
    <div className={cn("flex flex-col items-center justify-center space-y-2", className)} {...props}>
      <Spinner className="text-blue-500" />
      {text && (
        <p className="text-sm text-slate-600 dark:text-slate-400 animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
};

export { Spinner, LoadingSpinner };