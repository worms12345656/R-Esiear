import { ComponentPropsWithRef } from "react";

const Award = ({ className }: ComponentPropsWithRef<"div">) => {
  return (
    <div className={className}>
      <a>
        <span className="bg-award bg-no-repeat bg-[length:40px_40px] pb-[40px] pr-[40px]"></span>
      </a>
    </div>
  );
};

export default Award;
