import { useState } from 'react'
import Card from './card/Card';

const Panel = () => {

  const [headerText, setHeaderText] = useState("");
  const [sectionText, setSectionText] = useState("");
  const [footerText, setFooterText] = useState("");

  const [headerSize, setHeaderSize] = useState(16);
  const [sectionSize, setSectionSize] = useState(16);
  const [footerSize, setFooterSize] = useState(16);

  const [headerAlign, setHeaderAlign] = useState<"left" | "center" | "right">("left");
  const [sectionAlign, setSectionAlign] = useState<"left" | "center" | "right">("left");
  const [footerAlign, setFooterAlign] = useState<"left" | "center" | "right">("left");

  const [headerColor, setHeaderColor] = useState("#000000");
  const [sectionColor, setSectionColor] = useState("#000000");
  const [footerColor, setFooterColor] = useState("#000000");

  const [cardColor, setCardColor] = useState("#ffffff");

  const [cardRadius, setCardRadius] = useState(8);

  const [appHeaderText, setAppHeaderText] = useState("");
  const [appSectionText, setAppSectionText] = useState("");
  const [appFooterText, setAppFooterText] = useState("");

  const [appHeaderSize, setAppHeaderSize] = useState<number>(16);
  const [appSectionSize, setAppSectionSize] = useState<number>(16);
  const [appFooterSize, setAppFooterSize] = useState<number>(16);

  const [appHeaderAlign, setAppHeaderAlign] = useState<"left" | "center" | "right">("left");
  const [appSectionAlign, setAppSectionAlign] = useState<"left" | "center" | "right">("left");
  const [appFooterAlign, setAppFooterAlign] = useState<"left" | "center" | "right">("left");

  const [appHeaderColor, setAppHeaderColor] = useState<string>("#000000");
  const [appSectionColor, setAppSectionColor] = useState<string>("#000000");
  const [appFooterColor, setAppFooterColor] = useState<string>("#000000");

  const [appCardColor, setAppCardColor] = useState<string>("#ffffff");

  const [appCardRadius, setAppCardRadius] = useState<number>(8);


  const applyChanges = () => {
    setAppHeaderText(headerText)
    setAppSectionText(sectionText)
    setAppFooterText(footerText)


    setAppHeaderSize(headerSize);
    setAppSectionSize(sectionSize);
    setAppFooterSize(footerSize);

    setAppHeaderAlign(headerAlign);
    setAppSectionAlign(sectionAlign);
    setAppFooterAlign(footerAlign);

    setAppHeaderColor(headerColor);
    setAppSectionColor(sectionColor);
    setAppFooterColor(footerColor);

    setAppCardColor(cardColor);
    setAppCardRadius(cardRadius);

  }

  return (
    <div className='flex justify-between'>

      <div className="p-4 border-1 rounded-lg m-1 ">
        <button className="border-1 rounded-lg p-1" onClick={applyChanges}>
          apply
        </button>
        <div className="flex flex-col gap-4  ">
          <h1 className="font-semibold">
            For Text
          </h1>
          <label>
            header
            <input type="text" placeholder="Enter Header Text" value={headerText}
              onChange={(e) => setHeaderText(e.target.value)}
              className="border-1"

            />
          </label>
          <label >
            section
            <input type="text" placeholder=" "
              value={sectionText}
              onChange={(e) => setSectionText(e.target.value)}
              className="border-1"
            />
          </label>
          <label>
            footer
            <input type="text" placeholder=""
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              className="border-1"

            />
          </label>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-semibold">for Font Size</h1>
          <label>
            header
            <input type="number" placeholder="16"
              value={headerSize}
              onChange={(e) => setHeaderSize(Number(e.target.value))}
              className="border-1"

            />
          </label>
          <label>
            section
            <input type="number" placeholder="16"
              value={sectionSize}
              onChange={(e) => setSectionSize(Number(e.target.value))}
              className="border-1"

            />
          </label>
          <label>
            footer
            <input type="number" placeholder="16"
              value={footerSize}
              onChange={(e) => setFooterSize(Number(e.target.value))}
              className="border-1"

            />
          </label>

        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-semibold">
            for alignment
          </h1>

          <label>
            header
            <select value={headerAlign}
              onChange={(e) =>
                setHeaderAlign(e.target.value as "left" | "center" | "right")
              }
            >
              <option value="left">left</option>
              <option value="center">center</option>
              <option value="right">right</option>
            </select>
          </label>


          <label

          >
            section
            <select
              value={sectionAlign}
              onChange={(e) =>
                setSectionAlign(e.target.value as "left" | "center" | "right")
              }
            >
              <option value="left">left</option>
              <option value="center">center</option>
              <option value="right">right</option>
            </select>
          </label>

          <label>
            footer
            <select
              value={footerAlign}
              onChange={(e) =>
                setFooterAlign(e.target.value as "left" | "center" | "right")
              }
            >
              <option value="left">left</option>
              <option value="center">center</option>
              <option value="right">right</option>
            </select>
          </label>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-semibold">for Color</h1>
          <label>
            header
            <input type="color" value={headerColor}
              onChange={(e) => setHeaderColor(e.target.value)}
              className="border-1"

            />
          </label>
          <label>
            section
            <input type="color" value={sectionColor}
              onChange={(e) => setSectionColor(e.target.value)}
              className="border-1"

            />
          </label>
          <label>
            footer
            <input type="color" value={footerColor}
              onChange={(e) => setFooterColor(e.target.value)}
              className="border-1"

            />
          </label>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-semibold">for Card</h1>
          <label>
            card color
            <input type="color" value={cardColor}
              onChange={(e) => setCardColor(e.target.value)}
              className="border-1"

            />
          </label>
          <label>
            card radius
            <input type="number" placeholder="8"
              value={cardRadius}
              onChange={(e) => setCardRadius(Number(e.target.value))}
              className="border-1"

            />
          </label>
        </div>


      </div>

      <div className='flex items-center  justify-center w-screen h-screen'>
        <Card
          headerText={appHeaderText}
          sectionText={appSectionText}
          footerText={appFooterText}

          headerFontSize={appHeaderSize}
          sectionFontSize={appSectionSize}
          footerFontSize={appFooterSize}

          headerAlign={appHeaderAlign}
          sectionAlign={appSectionAlign}
          footerAlign={appFooterAlign}

          headerColor={appHeaderColor}
          sectionColor={appSectionColor}
          footerColor={appFooterColor}

          cardColor={appCardColor}
          cardRadius={appCardRadius}
//          configenable={true/false}
 //         configParent={div}
        />

      </div>
    </div>
  )
}

export default Panel