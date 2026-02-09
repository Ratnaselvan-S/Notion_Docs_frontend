import React, { useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { ColourSelector } from "../../util/constants/selectors";
import useOutsideClick from "../../util/customHooks/useOutsideClick";
import { BOLD } from "../../util/constants/appConstant";

const ToolBar = ({ applyFormat }) => {
  const [color, setColor] = useState();
  const [colorPicker, setColorPicker] = useState(false);
  const colourRef = useRef();

  useOutsideClick(colourRef, ColourSelector, setColorPicker);

  return (
    <div className="flex  border-b-2 border-gray-200 ">
      <div className="flex  border-1 p-1 m-5 bg-[#f9f9f9]">
        <button className="px-2" onClick={() => applyFormat(BOLD)}>
          B
        </button>
        <button className="px-2">I</button>
        <button className="px-2">U</button>

        <select>
          <option>S</option>
          <option>m</option>
          <option>L</option>
        </select>

        <div className="relative">
          <button
            onClick={() => setColorPicker(colorPicker ? false : true)}
            className="colourpicker"
          >
            C
          </button>

          <div className="absolute z-10" ref={colourRef}>
            {colorPicker && (
              <HexColorPicker
                color={color}
                onChange={(newColor) => {
                  setColor(newColor);
                  // applyFormat("color", newColor);
                }}
              />
            )}
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default ToolBar;
