import React, { useState } from "react";
import { UserPen, X } from "lucide-react";
import { axiosInstance } from "./lib/axios.js";

const SCHEMA_OPTIONS = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

export default function SegmentCreator() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [currentSelection, setCurrentSelection] = useState("");

  const getAvailableOptions = () => {
    const selectedValues = selectedSchemas.map((s) => s.value);
    return SCHEMA_OPTIONS.filter((opt) => !selectedValues.includes(opt.value));
  };

  const handleAddSchema = () => {
    if (!currentSelection) return;

    const selectedoption = SCHEMA_OPTIONS.find(
      (opt) => opt.value === currentSelection
    );
    if (selectedoption) {
      setSelectedSchemas([...selectedSchemas, selectedoption]);
      setCurrentSelection("");
    }
  };

  const handleRemoveSchema = (index) => {
    setSelectedSchemas(selectedSchemas.filter((_, i) => i !== index));
  };

  const handleSchemaChange = (index, newValue) => {
    const newOption = SCHEMA_OPTIONS.find((opt) => opt.value === newValue);
    if (newOption) {
      const updated = [...selectedSchemas];
      updated[index] = newOption;
      setSelectedSchemas(updated);
    }
  };

  const handleSaveSegment = async () => {
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((schema) => ({
        [schema.value]: schema.label,
      })),
    };

    console.log(payload);

    try {
      const res = await axiosInstance.post("", payload);

      if (res.status === 200) {
        alert("success");
      } else {
        alert("error");
      }
      console.log(res, "success");

      setSegmentName("");
      setSelectedSchemas([]);
      setCurrentSelection("");
      setIsPopupOpen(false);
    } catch (error) {
      alert("Error saving segment: " + error.message);
    }
  };

  const availableOptions = getAvailableOptions();
  const availableForCurrent = availableOptions.filter(
    (opt) => opt.value !== currentSelection
  );

  return (
    <div className="min-h-screen bg-gray-100 ">
      <div className="bg-tale-500 text-white w-full py-5 flex items-center px-2">
        <h2 className="text-lg font-medium">
          {" "}
          <button className="mr-3">←</button>
          View Audience
        </h2>
      </div>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setIsPopupOpen(true)}
          className="relative z-300 bg-transparent text-black  font-medium py-2 px-6 border border-white  shadow-md transition duration-200 mt-10"
        >
          Save segment
        </button>

        {isPopupOpen && (
          <div className="fixed inset-0  bg-gray-500/40 backdrop-blur-sm  flex items-center justify-end z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-xl h-screen overflow-scroll">
              {/* Header */}
              <div className="bg-blue-300 text-white px-6 py-4 flex items-center">
                <button
                  onClick={() => setIsPopupOpen(false)}
                  className="mr-3 hover:bg-teal-700 p-1 rounded"
                >
                  ←
                </button>
                <h2 className="text-lg font-medium">Saving Segment</h2>
              </div>

              <div className="p-6">
                {/* Segment Name Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter the Name of the Segment
                  </label>
                  <input
                    type="text"
                    value={segmentName}
                    onChange={(e) => setSegmentName(e.target.value)}
                    placeholder="Name of the segment"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Instructions */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-3">
                    To save your segment, you need to add the schemas to build
                    the query
                  </p>

                  {/* Legend */}
                  <div className="flex gap-4 mb-4 text-xs">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      <span className="text-gray-600">User Traits</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      <span className="text-gray-600">Group Traits</span>
                    </div>
                  </div>
                </div>

                {/* Selected Schemas */}
                <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-gray-50 min-h-[120px]">
                  {selectedSchemas.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center py-4">
                      No schemas added yet
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedSchemas.map((schema, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 bg-white border border-gray-200 rounded p-2"
                        >
                          <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></span>
                          <select
                            value={schema.value}
                            onChange={(e) =>
                              handleSchemaChange(index, e.target.value)
                            }
                            className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                          >
                            <option value={schema.value}>{schema.label}</option>
                            {availableForCurrent.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleRemoveSchema(index)}
                            className="text-gray-400 hover:text-red-500 p-1 flex-shrink-0"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add Schema Dropdown */}
                <div className="mb-4">
                  <select
                    value={currentSelection}
                    onChange={(e) => setCurrentSelection(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                    disabled={availableOptions.length === 0}
                  >
                    <option value="">Add schema to segment</option>
                    {availableOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Add New Schema Link */}
                <button
                  onClick={handleAddSchema}
                  disabled={!currentSelection}
                  className="text-teal-600 hover:text-teal-700 text-sm font-medium mb-6 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  + Add new schema
                </button>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleSaveSegment}
                    disabled={!segmentName || selectedSchemas.length === 0}
                    className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded transition duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                  >
                    Save the Segment
                  </button>
                  <button
                    onClick={() => setIsPopupOpen(false)}
                    className="px-4 py-2 text-red-500 hover:text-red-600 font-medium text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
