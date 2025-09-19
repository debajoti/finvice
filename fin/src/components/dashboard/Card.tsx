interface CardProps {
  portfolioData: any;
}

export const Card = ({portfolioData} : CardProps) => {
  const { summary, analysis } = portfolioData;

  return (
    <div className="max-w-full mx-auto my-8 p-6 bg-neutral-950 shadow-lg rounded-lg text-white">
      <h1 className="text-2xl font-bold text-neutral-100 mb-4">Portfolio Analysis</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-neutral-200 mb-2">Summary</h2>
        <p className="text-gray-100">
          {summary}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {analysis.map((stock: any, index: any) => (
          <div
            key={index}
            className="p-4 bg-gray-50 border rounded-md shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-semibold text-gray-800">{stock.symbol}</h3>
            <div className="mt-2">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Trend Analysis:</span>{' '}
               {stock.trend_analysis}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Volume Analysis:</span>{' '}
                {stock.volume_analysis}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Reason:</span>{' '}
                {stock.reason}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Recommendation:</span>{' '}
                <span
                  className={`${
                    stock.recommendation === 'buy'
                      ? 'text-green-600'
                      : 'text-yellow-600'
                  } font-semibold`}
                >
                  {stock.recommendation}
                </span>
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Risk:</span>{' '}
                <span
                  className={`${
                    stock.risk === 'medium' ? 'text-orange-500' : 'text-red-500'
                  } font-semibold`}
                >
                  {stock.risk}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
