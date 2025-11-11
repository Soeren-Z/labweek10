import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
    const [formData, setFormData] = useState({
        email: "",
        name: "",
        address: "",
        address2: "",
        city: "",
        province: "",
        postalCode: "",
        terms: false,
    });
    const [submittedData, setSubmittedData] = useState(null);
    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmittedData({ ...formData });
    };
    const provinces = [
        "Alberta",
        "British Columbia",
        "Manitoba",
        "New Brunswick",
        "Newfoundland and Labrador",
        "Northwest Territories",
        "Nova Scotia",
        "Nunavut",
        "Ontario",
        "Prince Edward Island",
        "Quebec",
        "Saskatchewan",
        "Yukon",
    ];
    return (
        <div className="App">
            <header className="App-header">
                <h1>Data Entry Form</h1>
            </header>
            <main className="max-w-lg mx-auto mt-10 p-6 border rounded-2xl shadow-md">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="email" className="block font-medium">Email:</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="name@example.com"
                            required
                            className="w-full border rounded p-2"
                        />
                        </div>
                        <div>
                        <label htmlFor="name" className="block font-medium">Name:</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Name"
                            required
                            className="w-full border rounded p-2"
                        />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="address" className="block font-medium">Address:</label>
                        <input
                            id="address"
                            name="address"
                            type="text"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Address"
                            required
                            className="w-full border rounded p-2"
                        />
                    </div>

                    <div>
                        <label htmlFor="address2" className="block font-medium">Address 2:</label>
                        <input
                            id="address2"
                            name="address2"
                            type="text"
                            value={formData.address2}
                            onChange={handleChange}
                            placeholder="Address 2"
                            className="w-full border rounded p-2"
                        />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="city" className="block font-medium">City:</label>
                        <input
                            id="city"
                            name="city"
                            type="text"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="City"
                            required
                            className="w-full border rounded p-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="province" className="block font-medium">Province:</label>
                        <select
                            id="province"
                            name="province"
                            type="text"
                            value={formData.province}
                            onChange={handleChange}
                            required
                            className="w-full border rounded p-2 bg-white"
                        >
                            <option value="">Select a Province:</option>
                            {provinces.map((prov) => (
                                <option key={prov} value={prov}>{prov}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="postalCode" className="block font-medium">Postal Code:</label>
                        <input
                            id="postalCode"
                            name="postalCode"
                            type="text"
                            value={formData.postalCode}
                            onChange={handleChange}
                            placeholder="A1A 1A1"
                            required
                            className="w-full border rounded p-2"
                        />
                    </div>
                    </div>
                    <div className="flex items-center">
                        <input
                            id="terms"
                            name="terms"
                            type="checkbox"
                            checked={formData.terms}
                            onChange={handleChange}
                            required
                            className="mr-2"
                        />
                        <label htmlFor="terms">Agree To The Terms And Conditions</label>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white font-semibold p-2 rounded hover:bg-blue-700">Submit</button>
                </form>
                {submittedData && (
                    <section className="flex flex-col items-center mt-10">
                        <h2 className="text-2xl font-semibold mb-4">Submitted Info</h2>
                        <table className="border-collapse border border-gray-300 w-3/4">
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-left">Email:</td>
                                <td className="border border-gray-300 px-4 py-2 text-left">{submittedData.email}</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-left">Name:</td>
                                <td className="border border-gray-300 px-4 py-2 text-left">{submittedData.name}</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-left">Address:</td>
                                <td className="border border-gray-300 px-4 py-2 text-left">{submittedData.address}, {submittedData.address2}</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-left">City:</td>
                                <td className="border border-gray-300 px-4 py-2 text-left">{submittedData.city}</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-left">Province:</td>
                                <td className="border border-gray-300 px-4 py-2 text-left">{submittedData.province}</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-left">Postal Code:</td>
                                <td className="border border-gray-300 px-4 py-2 text-left">{submittedData.postalCode}</td>
                            </tr>
                        </table>
                    </section>
                )}
            </main>
        </div>
    );
}

export default App;