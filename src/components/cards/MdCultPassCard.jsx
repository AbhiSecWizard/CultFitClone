export const MdCultCardContent = () => {
  const CultPassData = [
    {
      id: 1,
      name: "Abhishek",
      
      detailAbout: "tum kya kr rahe ho",
    },
    {
      id: 2,
      name: "Abhishek",
      detailAbout: "tum kya kr rahe ho",
    },
    {
      id: 3,
      name: "Abhishek",
      detailAbout: "tum kya kr rahe ho",
    },
  ];

  return (
    <div className="relative -translate-y-16">
      {/* Cards Wrapper */}
      <div className="max-w-6xl mx-auto flex gap-8 justify-center">
        {CultPassData.map(item => (
          <div
            key={item.id}
            className="
              bg-white 
              w-[280px] 
              px-6 py-5
              rounded-xl 
              shadow-[0_20px_40px_rgba(0,0,0,0.25)]
              transition
              hover:-translate-y-2
              hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            "
          >
            <h2 className="font-semibold text-lg text-gray-900">
              {item.name}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {item.detailAbout}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
