import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

type Data = {
    id: number;
    word: number;
    time: string;
    accuracy: number;
    wpm: number;
  };

const data : Data[] = [
  {
    id: 1,
    word: 30,
    time: "Today",
    accuracy: 98,
    wpm: 52
  },
   {
    id: 2,
    word: 30,
    time: "Today",
    accuracy: 98,
    wpm: 52
  },
   {
    id: 3,
    word: 30,
    time: "Today",
    accuracy: 98,
    wpm: 52
  },
   {
    id: 4,
    word: 30,
    time: "Today",
    accuracy: 98,
    wpm: 52
  },
   {
    id: 5,
    word: 30,
    time: "Today",
    accuracy: 98,
    wpm: 52
  },
];

const Level = ({data}:{ data: Data }) => {
  return (
    <div className={`flex items-center justify-between ${data.id !== 5 ? "border-b border-gray-600":""}`}>
      <div className="flex flex-col gap-1">
        <h3 className={`${bebas.className} text-main`}>WPM {data.wpm}</h3>
        <span className="text-gray-400 font-medium">Accuracy {data.accuracy}%</span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className={`text-xl ${bebas.className} font-black text-main`}>Level {data.id}</h3>
        <span><span className="text-main">{data.time}</span>.{data.word}Words</span>
      </div>
    </div>
  )
}

function RecentTests() {
  return (
    <div className="w-full bg-background border border-gray-400 py-3 px-5 rounded-md">
      <div className="w-full pb-2 flex items-center justify-between border-b border-b-gray-400">
        <h2 className={`text-xl font-bold ${bebas.className}`}>Recent Tests</h2>
        <span className="text-sm text-gray-500 cursor-pointer">View all</span>
      </div>
      <div className="h-42 pt-4 overflow-y-auto flex flex-col gap-4 scrollbar-thumb-main">
        {
          data.map((x) => (
            <Level data={x} key={x.id} />
          ))
        }
      </div>
    </div>
  )
}

export default RecentTests;