import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import * as htmlToImage from "html-to-image";
import { jsPDF } from "jspdf";
import axiosInstance from "../utils/axiosinstance";

const SeatingChart = ({ projectId: propProjectId }) => {
  const params = useParams();
  const projectId = propProjectId || params.projectId;
  const [guests, setGuests] = useState([]);
  const [newGuest, setNewGuest] = useState("");
  const [seats, setSeats] = useState(Array(50).fill(null));
  const pdfRef = useRef(null);

  useEffect(() => {
    if (projectId) {
      fetchGuests();
      fetchSeating();
    }
  }, [projectId]);

  const fetchGuests = async () => {
    try {
      const { data } = await axiosInstance.get(`/api/guests/${projectId}`);
      setGuests(data);
    } catch (err) {
      console.error("Error fetching guests:", err);
    }
  };

  const fetchSeating = async () => {
    try {
      const { data } = await axiosInstance.get(`/api/seating/${projectId}`);
      const updated = Array(50).fill(null);
      data.forEach((s) => {
        updated[s.seatIndex] = s.guestName;
      });
      setSeats(updated);
    } catch (err) {
      console.error("Error fetching seating:", err);
    }
  };

  const assignSeat = async (index, guest) => {
    try {
      await axiosInstance.post("/api/seating", { projectId, seatIndex: index, guestName: guest });
    } catch (err) {
      console.error("Error assigning seat:", err);
    }
  };

  const handleDragStart = (e, guest) => {
    e.dataTransfer.setData("text/plain", guest.name);
  };

  const handleDrop = async (e, index) => {
    e.preventDefault();
    const guestName = e.dataTransfer.getData("text/plain");

    if (seats.includes(guestName)) {
      alert(`${guestName} is already seated.`);
      return;
    }

    const updatedSeats = [...seats];
    updatedSeats[index] = guestName;
    setSeats(updatedSeats);
    await assignSeat(index, guestName);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleAddGuest = () => {
    if (!newGuest.trim()) return;
    const manualGuest = { name: newGuest, category: "Guest" };
    setGuests([...guests, manualGuest]);
    setNewGuest("");
  };

  const downloadAsImage = async () => {
    try {
      const dataUrl = await htmlToImage.toPng(pdfRef.current);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "seating_chart.png";
      link.click();
    } catch (error) {
      console.error("Error generating image:", error);
    }
  };

  const downloadAsPDF = async () => {
    try {
      const dataUrl = await htmlToImage.toPng(pdfRef.current);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("seating_chart.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  const SEATS_PER_TABLE = 5;
  const TABLE_COUNT = Math.ceil(seats.length / SEATS_PER_TABLE);
  const tables = Array.from({ length: TABLE_COUNT }, (_, i) =>
    seats.slice(i * SEATS_PER_TABLE, (i + 1) * SEATS_PER_TABLE)
  );

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Guest List Panel */}
      <div className="w-full lg:w-64 shrink-0 space-y-3">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Add Guest</p>
          <input
            type="text"
            placeholder="Guest name"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all mb-2"
            value={newGuest}
            onChange={(e) => setNewGuest(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddGuest()}
          />
          <button
            onClick={handleAddGuest}
            className="w-full bg-[#b06a5d] text-white py-2 rounded-xl text-sm font-medium hover:bg-[#8d5347] transition-colors"
          >
            Add Guest
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Drag to assign ({guests.length})
          </p>
          {guests.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No guests yet</p>
          ) : (
            <ul className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
              {guests.map((guest, index) => (
                <li
                  key={index}
                  draggable
                  onDragStart={(e) => handleDragStart(e, guest)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#f9efe7] hover:bg-[#f0d9d3] cursor-grab active:cursor-grabbing transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#b06a5d] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                    {guest.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{guest.name}</p>
                    {guest.category && <p className="text-xs text-gray-400">{guest.category}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Export buttons */}
        <div className="flex flex-col gap-2">
          <button
            onClick={downloadAsImage}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-sm text-[#b06a5d] border border-[#b06a5d] rounded-xl hover:bg-[#f0d9d3] transition-colors"
          >
            Save as Image
          </button>
          <button
            onClick={downloadAsPDF}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-sm text-[#b06a5d] border border-[#b06a5d] rounded-xl hover:bg-[#f0d9d3] transition-colors"
          >
            Export PDF
          </button>
        </div>
      </div>

      {/* Table Layout */}
      <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm" ref={pdfRef}>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Table Layout</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {tables.map((tableSeats, tableIndex) => (
            <div
              key={tableIndex}
              className="bg-[#f9efe7] rounded-2xl p-4 flex flex-col items-center border border-[#e0c9c3]"
            >
              <p className="text-xs font-semibold text-[#b06a5d] mb-3 uppercase tracking-wide">
                Table {tableIndex + 1}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {tableSeats.map((seat, seatOffset) => {
                  const seatIndex = tableIndex * SEATS_PER_TABLE + seatOffset;
                  return (
                    <div
                      key={seatIndex}
                      onDrop={(e) => handleDrop(e, seatIndex)}
                      onDragOver={handleDragOver}
                      className={`w-14 h-14 flex items-center justify-center rounded-full border-2 text-xs text-center transition-all leading-tight p-1 ${
                        seat
                          ? "border-[#b06a5d] bg-[#b06a5d] text-white font-medium shadow-sm"
                          : "border-[#e0c9c3] bg-white text-gray-400 hover:border-[#b06a5d] hover:bg-[#f0d9d3] hover:text-[#b06a5d]"
                      }`}
                    >
                      {seat || `${seatIndex + 1}`}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeatingChart;
