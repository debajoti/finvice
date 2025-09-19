import { useUser } from "@clerk/clerk-react";
import type { Company } from "../../../types/types";
import { useState, useEffect } from "react";
import { TrashIcon, Info, LoaderCircle } from "lucide-react";
import { Card } from "./Card";


const API_END = import.meta.env.VITE_API_END;
if (!API_END) throw new Error("No api end")

function Frame() {
  const { isSignedIn, isLoaded, user } = useUser();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanies, setSelectedCompanies] = useState<Company[]>([]);
  const [query, setQuery] = useState("");
  const [analysis, setAnalysis] = useState<null | Record<string, any>>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetch(`${API_END}/companies`)
      .then(async (res) => {
        const data = await res.json();
        setCompanies(data);
      })
      .catch((err) => {
        console.log("Error fetching companies:", err);
      });
  }, []);

  const toggleCompany = (company: Company) => {
    const exists = selectedCompanies.some((c) => c.symbol === company.symbol);
    if (exists) {
      setSelectedCompanies((prev) =>
        prev.filter((c) => c.symbol !== company.symbol)
      );
    } else {
      setSelectedCompanies((prev) => [...prev, company]);
    }
  };

  const filteredCompanies = companies.filter((c) => {
    const symbol = (c.symbol || "").toLowerCase();
    const name = (c.name || "").toLowerCase();
    const q = query.toLowerCase();
    return symbol.includes(q) || name.includes(q);
  });

  const handleSubmit = () => {
    if (selectedCompanies.length === 0) return; 
    setLoading(true);
    setAnalysis(null); 
    fetch(`${API_END}/prices`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selectedCompanies),
    })
      .then((res) => res.json())
      .then((data) => setAnalysis(data))
      .catch((e) => {
        console.log("Error : ", e);
      })
      .finally(() => setLoading(false));
  };

  if (!isLoaded) {
    return <div>Loading...</div>;
  }
  if (!isSignedIn) {
    return <div>Sign in to view this page</div>;
  }

  return (
    <div className="min-h-screen m-14">
      <p className="text-3xl font-sans">Hello there,</p>
      <p className="text-6xl font-sans font-bold text-teal-600">
        {user.firstName}
      </p>

      <div className="mt-10 text-2xl font-bold">Portfolio</div>

      <div className="mt-6 relative">
        <input
          type="text"
          placeholder="Search companies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-2 rounded-lg border border-gray-400 w-full"
        />

        {query && (
          <div className="absolute z-10 bg-neutral-900 border border-gray-300 mt-1 rounded-lg shadow-md w-full max-h-60 overflow-y-auto">
            {filteredCompanies.length > 0 ? (
              filteredCompanies.map((company) => (
                <div
                  key={company.symbol}
                  onClick={() => {
                    toggleCompany(company);
                    setQuery("");
                  }}
                  className="p-2 cursor-pointer hover:bg-gray-950"
                >
                  <p className="flex justify-between mx-2">
                    <p>{company.symbol} — {company.name} </p> {company.industry_category}
                  </p>
                </div>
              ))
            ) : (
              <div className="p-2 text-gray-500">No results</div>
            )}
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {selectedCompanies.map((company) => (
          <div
            key={company.symbol}
            className="flex items-center gap-2 bg-neutral-700 p-3 rounded-lg"
          >
            <span className="font-medium">{company.symbol}</span>
            <button
              className="text-sm text-red-600"
              onClick={() => toggleCompany(company)}
            >
              <TrashIcon className="h-5 w-5" />
            </button>
            <button
              className="text-sm text-blue-600"
              onClick={() =>
                console.log("Open info modal for", company.symbol)
              }
            >
              <Info className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={loading || selectedCompanies.length === 0} 
        className={`mx-auto w-full m-10 border-2 p-4 rounded-xl font-bold transition-colors cursor-pointer text-black ${
          loading || selectedCompanies.length === 0
            ? "bg-neutral-800 border-gray-400 cursor-not-allowed text-neutral-500"
            : "bg-teal-500 border-teal-900 hover:bg-white"
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <LoaderCircle className="h-5 w-5 animate-spin" />
            Analysing...
          </span>
        ) : (
          "Let's Analyse"
        )}
      </button>

      
      {analysis ? <Card portfolioData={analysis} /> : null}
    </div>
  );
}

export default Frame;