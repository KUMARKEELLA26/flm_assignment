import React, { useState, useEffect, useMemo } from 'react';

const mockCompanies = [
  { id: 1, name: "Tech Innovations Inc.", location: "San Francisco, USA", industry: "Technology", employees: 1240, founded: 2015, description: "AI-powered enterprise solutions" },
  { id: 2, name: "FinanceFlow Solutions", location: "New York, USA", industry: "Finance", employees: 820, founded: 2008, description: "Modern banking infrastructure" },
  { id: 3, name: "HealthPlus Medical", location: "London, UK", industry: "Healthcare", employees: 450, founded: 2012, description: "Digital health platform" },
  { id: 4, name: "Retail Giant Pvt Ltd", location: "Mumbai, India", industry: "Retail", employees: 2500, founded: 2005, description: "Omnichannel retail leader" },
  { id: 5, name: "ManuFact Engineering", location: "Berlin, Germany", industry: "Manufacturing", employees: 630, founded: 2018, description: "Smart factory automation" },
  { id: 6, name: "DataDrive AI", location: "Bangalore, India", industry: "Technology", employees: 340, founded: 2020, description: "Data intelligence platform" },
  { id: 7, name: "InvestWise Capital", location: "Tokyo, Japan", industry: "Finance", employees: 210, founded: 2011, description: "Fintech investment tools" },
  { id: 8, name: "CareWell Clinics", location: "Paris, France", industry: "Healthcare", employees: 175, founded: 2019, description: "Telemedicine network" },
  { id: 9, name: "ShopEasy Online", location: "Sydney, Australia", industry: "Retail", employees: 910, founded: 2014, description: "E-commerce marketplace" },
  { id: 10, name: "BuildCorp Constructions", location: "Shanghai, China", industry: "Manufacturing", employees: 1520, founded: 2002, description: "Sustainable infrastructure" },
  { id: 11, name: "GreenEnergy Tech", location: "San Francisco, USA", industry: "Technology", employees: 290, founded: 2022, description: "Renewable energy software" },
  { id: 12, name: "MediCare Global", location: "London, UK", industry: "Healthcare", employees: 680, founded: 2010, description: "Global healthcare analytics" },
];

const App = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [viewMode, setViewMode] = useState('cards');

  const [selectedCompany, setSelectedCompany] = useState(null);

  // Sorting & Pagination
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1100));
        setCompanies(mockCompanies);
      } catch (err) {
        setError("Failed to fetch companies from the server.");
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase().trim());
      const matchesIndustry = selectedIndustry === 'All' || company.industry === selectedIndustry;
      const matchesLocation = selectedLocation === 'All' || company.location === selectedLocation;
      return matchesSearch && matchesIndustry && matchesLocation;
    });
  }, [companies, searchTerm, selectedIndustry, selectedLocation]);

  const sortedCompanies = useMemo(() => {
    let sortable = [...filteredCompanies];
    if (sortField) {
      sortable.sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (typeof valA === 'string') {
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      });
    }
    return sortable;
  }, [filteredCompanies, sortField, sortOrder]);

  const totalPages = Math.ceil(sortedCompanies.length / itemsPerPage);
  const paginatedCompanies = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedCompanies.slice(start, start + itemsPerPage);
  }, [sortedCompanies, currentPage]);

  const industries = ['All', ...new Set(companies.map(c => c.industry))];
  const locations = ['All', ...new Set(companies.map(c => c.location))];

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedIndustry('All');
    setSelectedLocation('All');
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const goToPage = (page) => setCurrentPage(page);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-xl font-medium text-slate-700">Loading companies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">Something went wrong</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button onClick={() => window.location.reload()} className="px-8 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition font-medium">Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 tracking-tight flex items-center gap-4">
              <span className="text-blue-600">🏢</span> Company Directory
            </h1>
            <p className="text-slate-600 mt-3 text-lg">Discover and filter companies from around the world</p>
          </div>
          <button onClick={resetFilters} className="flex items-center gap-3 px-7 py-3.5 bg-white border border-slate-300 hover:border-slate-400 rounded-2xl font-medium text-slate-700 hover:text-slate-900 transition-all active:scale-95">
            <span>↺</span> Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow border border-slate-100 p-7 sticky top-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-7 flex items-center gap-3">🔍 Filters</h2>
              <div className="space-y-8">
                <div>
                  <label className="text-sm font-medium text-slate-500 block mb-2">Company Name</label>
                  <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search companies..." className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-2xl px-5 py-4 text-base outline-none transition" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-500 block mb-2">Industry</label>
                  <select value={selectedIndustry} onChange={(e) => setSelectedIndustry(e.target.value)} className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-2xl px-5 py-4 text-base outline-none transition">
                    {industries.map(industry => <option key={industry} value={industry}>{industry}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-500 block mb-2">Location</label>
                  <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-2xl px-5 py-4 text-base outline-none transition">
                    {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-10 pt-6 border-t border-slate-100 text-sm">
                Showing <span className="font-semibold text-slate-900">{filteredCompanies.length}</span> companies
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {/* View Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div className="inline-flex bg-white rounded-3xl p-1 shadow-sm border border-slate-100">
                <button onClick={() => { setViewMode('cards'); setCurrentPage(1); }} className={`px-8 py-3 rounded-3xl font-medium transition-all flex items-center gap-2 ${viewMode === 'cards' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}>🗂️ Cards</button>
                <button onClick={() => { setViewMode('table'); setCurrentPage(1); }} className={`px-8 py-3 rounded-3xl font-medium transition-all flex items-center gap-2 ${viewMode === 'table' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}>📊 Table</button>
              </div>
              <div className="text-slate-500 font-medium">{filteredCompanies.length} results</div>
            </div>

            {filteredCompanies.length === 0 && (
              <div className="bg-white rounded-3xl py-24 text-center border border-slate-100">
                <div className="text-7xl mb-6">🔍</div>
                <h3 className="text-2xl font-semibold text-slate-800">No companies found</h3>
                <p className="text-slate-500 mt-3">Please try adjusting your filters</p>
                <button onClick={resetFilters} className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition font-medium">Clear All Filters</button>
              </div>
            )}

            {/* Cards View */}
            {viewMode === 'cards' && filteredCompanies.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedCompanies.map(company => (
                  <div key={company.id} className="bg-white border border-slate-100 rounded-3xl p-7 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
                    <h3 className="font-semibold text-xl text-slate-900 group-hover:text-blue-600 transition-colors">{company.name}</h3>
                    <p className="text-slate-500 mt-2 text-sm line-clamp-2">{company.description}</p>
                    <div className="flex flex-wrap gap-2 my-6">
                      <span className="px-4 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-full flex items-center gap-1">📍 {company.location}</span>
                      <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">{company.industry}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-8 text-sm">
                      <div><p className="text-slate-400 text-xs tracking-widest">EMPLOYEES</p><p className="font-semibold text-lg mt-1">{company.employees.toLocaleString()}</p></div>
                      <div><p className="text-slate-400 text-xs tracking-widest">FOUNDED</p><p className="font-semibold text-lg mt-1">{company.founded}</p></div>
                    </div>
                    <button onClick={() => setSelectedCompany(company)} className="mt-8 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-2xl transition-all active:scale-95">View Details</button>
                  </div>
                ))}
              </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && filteredCompanies.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead className="bg-slate-50">
                      <tr className="border-b border-slate-200">
                        <th onClick={() => handleSort('name')} className="cursor-pointer py-5 px-8 text-left font-semibold text-slate-600 hover:text-slate-900">Company {sortField === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}</th>
                        <th onClick={() => handleSort('location')} className="cursor-pointer py-5 px-8 text-left font-semibold text-slate-600 hover:text-slate-900">Location {sortField === 'location' && (sortOrder === 'asc' ? '↑' : '↓')}</th>
                        <th className="py-5 px-8 text-left font-semibold text-slate-600">Industry</th>
                        <th onClick={() => handleSort('employees')} className="cursor-pointer py-5 px-8 text-right font-semibold text-slate-600 hover:text-slate-900">Employees {sortField === 'employees' && (sortOrder === 'asc' ? '↑' : '↓')}</th>
                        <th className="py-5 px-8 text-right font-semibold text-slate-600">Founded</th>
                        <th className="py-5 px-8 w-24"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {paginatedCompanies.map((company) => (
                        <tr key={company.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-6 px-8">
                            <div className="font-semibold text-slate-900">{company.name}</div>
                            <div className="text-sm text-slate-500 mt-1 line-clamp-2">{company.description}</div>
                          </td>
                          <td className="py-6 px-8 text-slate-600">{company.location}</td>
                          <td className="py-6 px-8">
                            <span className="inline-flex px-5 py-2 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-3xl">
                              {company.industry}
                            </span>
                          </td>
                          <td className="py-6 px-8 text-right font-semibold text-slate-800">{company.employees.toLocaleString()}</td>
                          <td className="py-6 px-8 text-right text-slate-600 font-medium">{company.founded}</td>
                          <td className="py-6 px-8 text-right">
                            <button onClick={() => setSelectedCompany(company)} className="text-blue-600 hover:text-blue-700 font-medium">View →</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Pagination */}
            {filteredCompanies.length > 0 && (
              <div className="flex flex-col sm:flex-row justify-between items-center mt-10 gap-4">
                <div className="text-sm text-slate-500">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedCompanies.length)} of {sortedCompanies.length} companies
                </div>

                <div className="flex gap-2">
                  <button disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)} className="px-5 py-2.5 bg-white border border-slate-300 rounded-2xl disabled:opacity-50 hover:bg-slate-50 transition">Previous</button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button key={page} onClick={() => goToPage(page)} className={`px-5 py-2.5 rounded-2xl font-medium transition ${currentPage === page ? 'bg-blue-600 text-white' : 'bg-white border border-slate-300 hover:bg-slate-50'}`}>{page}</button>
                  ))}
                  <button disabled={currentPage === totalPages} onClick={() => goToPage(currentPage + 1)} className="px-5 py-2.5 bg-white border border-slate-300 rounded-2xl disabled:opacity-50 hover:bg-slate-50 transition">Next</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== RESPONSIVE MODAL ==================== */}
      {selectedCompany && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-lg md:max-w-xl rounded-3xl shadow-2xl overflow-hidden my-8">
            {/* Modal Header */}
            <div className="px-6 md:px-8 pt-8 pb-6 border-b flex justify-between items-start">
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">{selectedCompany.name}</h2>
                <p className="text-slate-500 mt-1 text-base">{selectedCompany.location}</p>
              </div>
              <button 
                onClick={() => setSelectedCompany(null)} 
                className="text-4xl leading-none text-slate-400 hover:text-slate-600 transition-colors ml-4"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8">
              <p className="text-slate-700 leading-relaxed text-[15px] md:text-base">
                {selectedCompany.description}
              </p>

              {/* Info Grid - Responsive */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
                <div className="bg-slate-50 rounded-2xl p-5 text-center">
                  <div className="uppercase text-xs tracking-widest text-slate-400">Industry</div>
                  <div className="font-semibold mt-3 text-lg md:text-xl">{selectedCompany.industry}</div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-5 text-center">
                  <div className="uppercase text-xs tracking-widest text-slate-400">Employees</div>
                  <div className="font-semibold mt-3 text-lg md:text-xl">{selectedCompany.employees.toLocaleString()}</div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-5 text-center">
                  <div className="uppercase text-xs tracking-widest text-slate-400">Founded</div>
                  <div className="font-semibold mt-3 text-lg md:text-xl">{selectedCompany.founded}</div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 md:px-8 py-6 flex justify-end border-t">
              <button 
                onClick={() => setSelectedCompany(null)} 
                className="px-8 md:px-10 py-3.5 bg-white border border-slate-300 rounded-2xl font-semibold hover:bg-slate-100 transition w-full sm:w-auto"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;