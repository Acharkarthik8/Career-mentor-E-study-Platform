import React, { useEffect, useState } from 'react';
import { Users, BookOpen, Globe, LucideIcon, Earth, MapPinHouse, Building2, Languages } from 'lucide-react';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import PageMeta from '../../components/common/PageMeta';
import { getDashboardData } from '../../services/UserService';
import { DashboardData } from '../../model/DashboardData';


interface MetricCardProps {
    icon: React.ElementType;       // Icon component
    label: string;
    value: number;
    subtitle?: string;
    bgColor?: string;
    iconBgColor?: string;
    iconColor?: string;
}

// interface LocationCardProps {
//     data: LocationData;
// }

// interface LocationItem {
//     name: string;
//     count: number;
// }

const Dashboard: React.FC = () => {

    const [dashboardState, DashboardDataList] = getDashboardData();
    const [dashboardData, setDashbaordData] = useState<DashboardData>();

    useEffect(() => {
        fetchDashboardData();
    }, [])

    const fetchDashboardData = async () => {
        await DashboardDataList();
    }

    useEffect(() => {
        if (dashboardState?.data) {
            setDashbaordData(dashboardState?.data)
        }
    }, [dashboardState?.data])

    const MetricCard: React.FC<MetricCardProps> = ({
        icon: Icon,
        label,
        value,
        subtitle,
        bgColor = "bg-white",
        iconBgColor = "bg-blue-50",
        iconColor = "text-blue-600", }) => {
        return (
            <div className={`${bgColor} rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow`}>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`p-3 rounded-lg ${iconBgColor}`}>
                                <Icon className={`w-6 h-6 ${iconColor}`} />
                            </div>
                            <h3 className="text-sm font-medium text-gray-600">{label}</h3>
                        </div>

                        <div className="space-y-1">
                            <p className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</p>
                            {subtitle && (
                                <p className="text-sm text-gray-500">{subtitle}</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // const LocationCard: React.FC<LocationCardProps> = ({ data }) => {
    //     return (
    //         <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
    //             <div className="flex items-center gap-3 mb-4">
    //                 <div className="p-3 bg-purple-50 rounded-lg">
    //                     <MapPin className="w-6 h-6 text-purple-600" />
    //                 </div>
    //                 <h3 className="text-sm font-medium text-gray-600">{data.label}</h3>
    //             </div>

    //             <div className="space-y-3">
    //                 <div className="flex items-center justify-between">
    //                     <span className="text-sm text-gray-600">Countries</span>
    //                     <span className="text-2xl font-bold text-gray-900">{data.countries}</span>
    //                 </div>
    //                 <div className="flex items-center justify-between">
    //                     <span className="text-sm text-gray-600">States</span>
    //                     <span className="text-2xl font-bold text-gray-900">{data.states}</span>
    //                 </div>
    //                 <div className="flex items-center justify-between">
    //                     <span className="text-sm text-gray-600">Cities</span>
    //                     <span className="text-2xl font-bold text-gray-900">{data.cities}</span>
    //                 </div>
    //             </div>

    //             {data.change !== 0 && (
    //                 <div className="mt-4 pt-4 border-t border-gray-100">
    //                     <div className="flex items-center gap-1">
    //                         <TrendingUp className="w-4 h-4 text-green-600" />
    //                         <span className="text-sm font-medium text-green-600">
    //                             {data.change}%
    //                         </span>
    //                         <span className="text-sm text-gray-500">vs last month</span>
    //                     </div>
    //                 </div>
    //             )}
    //         </div>
    //     );
    // };

    // const countries: LocationItem[] = [
    //     { name: 'United States', count: 342 },
    //     { name: 'United Kingdom', count: 198 },
    //     { name: 'Canada', count: 156 },
    //     { name: 'Australia', count: 124 }
    // ];

    // const states: LocationItem[] = [
    //     { name: 'California', count: 98 },
    //     { name: 'Texas', count: 76 },
    //     { name: 'New York', count: 65 },
    //     { name: 'London', count: 54 }
    // ];

    // const cities: LocationItem[] = [
    //     { name: 'New York City', count: 45 },
    //     { name: 'Los Angeles', count: 38 },
    //     { name: 'London', count: 32 },
    //     { name: 'Toronto', count: 28 }
    // ];

    // const topLanguages: LocationItem[] = [
    //     { name: 'English', count: 456 },
    //     { name: 'Spanish', count: 298 },
    //     { name: 'French', count: 187 }
    // ];

    return (
        <><PageMeta
            title="Tackling Tinnitus"
            description="This is the LMS e-learning website" />
            <PageBreadcrumb pageTitle={"Dashboard"} /><div className="space-y-6"></div>
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    {/* <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your overview</p>
        </div> */}

                    {/* Metrics Grid */}
                    {/* Metrics Grid */}
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <MetricCard
                            icon={Users}
                            label={"Total Users"}
                            value={dashboardData?.totalUsers ?? 0}
                            bgColor="bg-blue-50"
                            iconBgColor="bg-blue-100"
                            iconColor="text-blue-600"
                        />

                        <MetricCard
                            icon={BookOpen}
                            label={'Active Courses'}
                            value={dashboardData?.totalCourses ?? 0}
                            bgColor="bg-green-50"
                            iconBgColor="bg-green-100"
                            iconColor="text-green-600"
                        />

                        <MetricCard
                            icon={Languages}
                            label={'Languages'}
                            value={dashboardData?.totalLanguages ?? 0}
                            subtitle="Supported languages"
                            bgColor="bg-purple-50"
                            iconBgColor="bg-purple-100"
                            iconColor="text-purple-600"
                        />
                        {/* <MetricCard
                            icon={MapPinHouse}
                            label={'Total States'}
                            value={dashboardData?.totalStates ?? 0}
                            bgColor="bg-orange-50"
                            iconBgColor="bg-orange-100"
                            iconColor="text-orange-600"
                        />
                           <MetricCard
                            icon={Building2}
                            label={'Total Cities'}
                            value={dashboardData?.totalCities ?? 0}
                            bgColor="bg-pink-50"
                            iconBgColor="bg-pink-100"
                            iconColor="text-pink-600"
                        />
                            <MetricCard
                            icon={Earth}
                            label={'Total Countries'}
                            value={dashboardData?.totalCountries ?? 0}
                            bgColor="bg-indigo-50"
                            iconBgColor="bg-indigo-100"
                            iconColor="text-indigo-600"
                        /> */}
                    </div>

                    {/* Additional Info Section */}
                    {/* <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                        User Distribution
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">User Distribution</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Active Users</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 rounded-full" style={{ width: '78%' }}></div>
                                        </div>
                                        <span className="text-sm font-medium text-gray-900">78%</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Inactive Users</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-gray-400 rounded-full" style={{ width: '22%' }}></div>
                                        </div>
                                        <span className="text-sm font-medium text-gray-900">22%</span>
                                    </div>
                                </div>
                            </div>
                        </div> */}

                    {/* Course Status */}
                    {/* <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Status</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Published</span>
                                    <span className="text-lg font-bold text-gray-900">42</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Draft</span>
                                    <span className="text-lg font-bold text-gray-900">10</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Archived</span>
                                    <span className="text-lg font-bold text-gray-900">4</span>
                                </div>
                            </div>
                        </div> */}

                    {/* Top Languages */}
                    {/* <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Languages</h3>
                            <div className="space-y-3">
                                {topLanguages.map((language) => (
                                    <div key={language.name} className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">{language.name}</span>
                                        <span className="text-lg font-bold text-gray-900">{language.count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div> */}

                    {/* Location Details */}
                    {/* <div className="mt-8">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Locations</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <h4 className="text-sm font-medium text-gray-600 mb-3">Countries</h4>
                                    <div className="space-y-2">
                                        {countries.map((country) => (
                                            <div key={country.name} className="flex items-center justify-between py-2 border-b border-gray-100">
                                                <span className="text-sm text-gray-700">{country.name}</span>
                                                <span className="text-sm font-semibold text-gray-900">{country.count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm font-medium text-gray-600 mb-3">States/Regions</h4>
                                    <div className="space-y-2">
                                        {states.map((state) => (
                                            <div key={state.name} className="flex items-center justify-between py-2 border-b border-gray-100">
                                                <span className="text-sm text-gray-700">{state.name}</span>
                                                <span className="text-sm font-semibold text-gray-900">{state.count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm font-medium text-gray-600 mb-3">Cities</h4>
                                    <div className="space-y-2">
                                        {cities.map((city) => (
                                            <div key={city.name} className="flex items-center justify-between py-2 border-b border-gray-100">
                                                <span className="text-sm text-gray-700">{city.name}</span>
                                                <span className="text-sm font-semibold text-gray-900">{city.count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </>
    );
};

export default Dashboard;