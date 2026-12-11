"use client"
import {CircleArrowLeftIcon, CircleArrowRightIcon, SearchIcon} from "lucide-react";
import { useState } from "react"

export function ImprortanceTable(){
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [search,setSearch]= useState<string>("");
    const itemsPerPage:number = 3;
    const tableData:{ id:number,reason:string, benefits:string, moreCities:string, licensedPhysicians:string, date:string, cityCode :string}[]= [
        {
            id:1,
          reason: "Chronic Pain Management",
          benefits:
            "Explore physician-guided medical marijuana treatment options for eligible patients experiencing persistent pain.",
          moreCities: "Houston, Dallas, Austin, San Antonio",
          licensedPhysicians: "Dr. Michael A. Gallagher",
          date:"2026-12-03",
          cityCode:"tx-houston, tx-dallas, tx-austin, tx-san-antonio"
        },
        {
            id:2,
          reason: "PTSD Support",
          benefits:
            "Eligible patients can discuss medical marijuana treatment options with a licensed physician as part of their care.",
          moreCities: "Fort Worth, Plano, Arlington, Irving",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-03",
          cityCode:"tx-fort-worth, tx-plano, tx-arlington, tx-irving"
        },
        {
            id:3,
          reason: "Epilepsy Treatment",
          benefits:
            "Learn about Texas medical cannabis eligibility and physician recommendations for qualifying seizure conditions.",
          moreCities: "El Paso, Lubbock, Amarillo, Midland",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-08",
          cityCode:"tx-el-paso, tx-lubbock, tx-amarillo, tx-midland"
        },
        {
            id:3,
          reason: "Cancer-Related Care",
          benefits:
            "Discuss potential symptom-management options and medical cannabis eligibility during a professional evaluation.",
          moreCities: "Corpus Christi, Galveston, Beaumont",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-08",
          cityCode:"tx-corpus-christi, tx-galveston, tx-beaumont"
        },
        {
            id:4,
          reason: "Multiple Sclerosis",
          benefits:
            "Understand available medical cannabis options and eligibility requirements through a physician consultation.",
          moreCities: "McAllen, Brownsville, Laredo",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-08",
          cityCode:"tx-mcallen, tx-brownsville, tx-laredo"
        },
        {
            id:5,
          reason: "Neurological Conditions",
          benefits:
            "Receive professional guidance about qualifying neurological conditions and available treatment pathways.",
          moreCities: "Waco, Temple, Killeen, Bryan",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-08",
          cityCode:"tx-waco, tx-temple, tx-killeen, tx-bryan"
        },
        {
            id:6,
          reason: "Muscle Spasticity",
          benefits:
            "Discuss physician-guided treatment possibilities for qualifying conditions involving muscle stiffness and spasms.",
          moreCities: "Denton, Frisco, McKinney, Allen",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-08",
          cityCode:"tx-denton, tx-frisco, tx-mckinney, tx-allen"
        },
        {
            id:7,
          reason: "Autism-Related Eligibility",
          benefits:
            "Learn about applicable Texas eligibility requirements and whether a medical evaluation may be appropriate.",
          moreCities: "Round Rock, Georgetown, Cedar Park",
          licensedPhysicians: "Texas-Licensed Physicians",
          date:"2026-12-08",
          cityCode:"tx-round-rock, tx-georgetown, tx-cedar-park"
        },
        {
            id:8,
          reason: "Personalized Physician Evaluation",
          benefits:
            "Get an individualized assessment of your medical history, eligibility, and potential next steps.",
          moreCities: "Available across supported Texas service areas",
          licensedPhysicians: "Dr. Michael A. Gallagher",
          date:"2026-12-08",
          cityCode:"Available across supported Texas service areas"
        },
        {
            id:9,
            reason:"Migraine Treatment",
            benefits:"Learn about Texas Medical Marijuana for Migraine Treatment",
            moreCities:"Austin, Dallas, Houston, San Antonia",
            licensedPhysicians:"Dr. Micheal A. Gallagher",
            date:"2026-12-26",
            cityCode:"tx-austin, tx-dallas, tx-houston, tx-san-antonio"
        },
        {
            id:10,
            reason:"Cancer Related Care",
            benefits:"Learn about Texas Medical Marijuana for  Cancer Related Care",
            moreCities:"Austin, Dallas, Houston, San Antonia",
            licensedPhysicians:"Dr. Micheal A. Gallagher",
            date:"2026-12-26",
            cityCode:"tx-austin, tx-dallas, tx-houston, tx-san-antonio"   
        },
        {
            id:11,
            reason:"Multiple Sclerosis",
            benefits:"Learn about Texas Medical Marijuana for Multiple Sclerosis",
            moreCities:"Available across supported Texas service areas",
            licensedPhysicians:"Texas-Licensed Physicians",
            date:"2026-12-26",
            cityCode:"Available across supported Texas service areas"
        },
       
        {
            id:13,
            reason:"Muscle Spasticity",
            benefits:"Learn about Texas Medical Marijuana for Muscle Spasticity",
            moreCities:"Available across supported Texas service areas",
            licensedPhysicians:"Dr. Micheal A. Gallagher",
            date:"2026-12-26",
            cityCode:"Available across supported Texas service areas"
        },
        {
            id:14,
            reason:"Autism-Related Eligibility",
            benefits:"Learn about Texas Medical Marijuana for Autism-Related Eligibility",
            moreCities:"Available across supported Texas service areas",
            licensedPhysicians:"Dr. Micheal A. Gallagher",
            date:"2026-12-26",
            cityCode:"tx-austin, tx-dallas, tx-houston, tx-san-antonio"
        },
        {
            id:15,
            reason:"Personalized Physician Evaluation",
            benefits:"Learn about Texas Medical Marijuana for Personalized Physician Evaluation",
            moreCities:"Available across supported Texas service areas",
            licensedPhysicians:"Dr. Micheal A. Gallagher",
            date:"2026-12-26",
            cityCode:"Available across supported Texas service areas"
        },
      ];
   const formatDate = (date:
    string):string=>{
    const dateObj =  new Date(date);
    return dateObj.toLocaleDateString('en-Us', {
        month:'long',
        day:'2-digit',
        year:'numeric',
        weekday:'long',
    });
   }
   const query = search.trim().toLowerCase();
   const filteredItems = tableData.filter(item =>
    item.reason.toLowerCase().includes(query) ||
    item.benefits.toLowerCase().includes(query) ||
    item.moreCities.toLowerCase().includes(query) ||
    item.licensedPhysicians.toLowerCase().includes(query) ||
    item.date.toLowerCase().includes(query) ||
    item.cityCode.toLowerCase().includes(query));
   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
   const startIndex = (currentPage - 1) * itemsPerPage;
   const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);
   const formatCityCode = (cityCode:string):string=>{
    return cityCode.split(',').map(city => city.trim().charAt(0).toUpperCase() + city.trim().slice(1).toLowerCase()).join(', ');
   }
    return (
        <div className="container mx-auto px-4 py-16 max-w-[1440px] my-10">
            <h2 className="text-2xl font-bold text-center mb-8 text-primary">Importance of a Medical Marijuana Card</h2>
            <div className="flex justify-center">
                <input type="text"
                placeholder="Search Here.... "
                value={search}
                onChange={(e)=>{
                    setSearch(e.target.value);
                    setCurrentPage(1);
                }}
                className="w-full max-w-[400px] border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
                />
                <button 
                onClick={()=>setCurrentPage(1)}
                className="bg-primary text-white px-4 py-2 rounded-full"><SearchIcon  className="w-6 h-6"/>
                </button>
            </div>
            <table className="importance-table">
                <thead>
                    <tr>
                        <th>Sr. No.</th>
                        <th>Reason</th>
                        <th>Benefits</th>
                        <th>More Cities Coming Soon</th>
                        <th>Liecensed Physicians</th>
                        <th>Date of Visit in Texas</th>
                        <th>City Code</th>
                    </tr>
                </thead>
                <tbody className="text-center">
                    {currentItems.length === 0 ? (
                        <tr>
                            <td colSpan={7}>No matching results found.</td>
                        </tr>
                    ) : currentItems.map((item, index) => (
                        <tr key={index}>
                            <td>{item.id}</td>
                        <td>{item.reason}</td>
                        <td>{item.benefits}</td>
                        <td>{item.moreCities}</td>
                        <td>{item.licensedPhysicians}</td>
                        <td>{formatDate(item.date)}</td>
                        <td>{formatCityCode(item.cityCode as string)}</td>
                    </tr>
                    ))}
                
                </tbody>
            </table>
            <div className="pagination-buttons">
                <button disabled={currentPage <= 1}
                    onClick={()=>setCurrentPage(currentPage -1)}
                > <CircleArrowLeftIcon className="w-6 h-6" /></button>
                {Array.from({length:totalPages}).map((_,index)=>(
                    
                    <button key={index} className={`py-2 px-4 rounded-full ${currentPage === index + 1  ? 'bg-primary text-white' : 'button-section hover:bg-primary hover:text-white'}`}
                    onClick={()=>setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
                <button disabled={currentPage >= totalPages}
                onClick={()=>setCurrentPage(currentPage+1)}
                > <CircleArrowRightIcon className="w-6 h-6"/></button>
            </div>
        </div>
    )
}