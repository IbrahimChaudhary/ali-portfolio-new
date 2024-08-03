import React from 'react';
import NumberTicker from "@/components/magicui/number-ticker";

const NumberTickerDemo = ({ value }:any) => {
  return (
    <div className="space-y-4 text-6xl font-semibold tracking-tighter text-white">
      <p className="whitespace-pre-wrap">
        <NumberTicker value={value} />
      </p>
    </div>
  );
};

export default NumberTickerDemo;
