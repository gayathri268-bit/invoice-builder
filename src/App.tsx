import { useFormik } from "formik";
import Sidebar from "./Sidebar";
import { FaTrash } from "react-icons/fa";
import { useRef } from "react";
import jsPDF from "jspdf";
import { toPng } from "html-to-image";

function App() {
  const formik = useFormik({
    initialValues: {
      clientName: "",
      address: "",
      invoiceNumber: "",
      invoiceDate: "",
      dueDate: "",

      items: [
        {
          description: "Website Design",
          quantity: 3,
          unitRate: 1000,
        },
        {
          description: "SEO Setup",
          quantity: 1,
          unitRate: 5000,
        }

      ]
    },
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const invoiceRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const printRef = useRef<HTMLDivElement>(null);

  const addItem = () => {
    formik.setFieldValue("items", [
      ...formik.values.items,
      {
        description: " ",
        quantity: 1,
        unitRate: 0,
      },
    ])
  };
  const deleteItem = (index: number) => {
    const items = [...formik.values.items];
    items.splice(index, 1);
    formik.setFieldValue("items", items);
  };

  const subtotal = formik.values.items.reduce(
    (sum, item) => sum + Number(item.quantity) *
      Number(item.unitRate),
    0
  )
  const tax = subtotal * 0.18;

  const grandTotal = subtotal + tax;

  const generatePDF = async () => {
  try {
    if (!printRef.current) return;
    buttonRef.current!.style.display = "none";
    
    printRef.current.style.position = "fixed";
    printRef.current.style.left = "0";
    printRef.current.style.top = "0";
    printRef.current.style.zIndex = "9999";
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const dataUrl = await toPng(printRef.current, {
      pixelRatio: 1,
      backgroundColor: "#ffffff",
    });
    
    printRef.current.style.position = "absolute";
    printRef.current.style.left = "-9999px";
    printRef.current.style.top = "0";
    printRef.current.style.zIndex = "-1";
    
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      const scale = 0.75;
      const pdfWidth = img.width * scale;
      const pdfHeight = img.height * scale;
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [pdfWidth, pdfHeight],
      });
      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice-${formik.values.invoiceNumber || "001"}.pdf`);
      buttonRef.current!.style.display = "flex";
    };
  } catch (error) {
    console.error(error);
    alert("Error creating PDF");
  }
};

  const inputClass = `w-full bg-slate-900/80 flex justify-center border border-slate-600 h-12 rounded-xl p-3 text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition`

  return (
    <>

      <div className=" flex min-h-screen p-6 bg-gray-900 text-white">
        <Sidebar />

        <div className="flex-1">
         
          <header className="h-15 p-4 bg-slate-900 border border-slate-700 rounded-lg flex justify-between items-center px-8">
         
            <input
              type="text"
              placeholder="Search..."
              className="bg-slate-800 px-4 outline-none py-2 m-3 text-gray-300 rounded-xl focus-border-blue-500 rounded-r-xl w-80" />

            <div className="flex items-center gap-6">
         
              <button className="text-xl hover:text-blue-400 transition">🔔</button>
         
              <img
                src="httpps://i.pravatar.cc/45"
                alt=""
                className="w-10 h-10 bg-blue-500 border rounded-full"
              />
              <div>
         
                <p className="text-sm text-gray-400">
                  Manager
                </p>
         
              </div>

            </div>
          </header>

          <main className="bg-slate-800 flex-1 flex justify-center items-start rounded-2xl shadow-xl">
         
            <div>
         
              <form
                ref={invoiceRef}
                onSubmit={formik.handleSubmit}
                className="
                w-full
                max-w-screen-xl
                mx-auto
                bg-gray-900
                rounded-3xl
                border border-slate-700
                p-4
                ">
                <h1 className="text-5xl font-bold mb-4 flex items-center justify-center tracking-wide">
                  VAT Invoice No. 4/2026 </h1>

                <h2 className="text-lg font-bold text-xl text-white mb-4 pb-2">
                  Invoice Details
                </h2>

                <div className="flex flex-cols-1 gap-1 p-3 bg-gray-800 rounded-xl border border-gray-700 text-gray-500 mb-4">

                  <label className="text-m gap-2 p-3 flex items-center font-semibold text-gray-200">InvoiceNumber:</label>

                  <input
                    name="invoiceNumber"
                    value={formik.values.invoiceNumber}
                    onChange={formik.handleChange}
                    placeholder="Invoice Number "
                    className={`${inputClass} w-full`}
                  />

                  <label className="text-m gap-2 p-3 flex items-center font-semibold text-gray-200">InvoiceDate:</label>

                  <input
                    type="date"
                    name="invoiceDate"
                    value={formik.values.invoiceDate}
                    onChange={formik.handleChange}
                    placeholder="InvoiceDate"
                    className={`${inputClass} w-full`}
                  />

                  <label className="text-m gap-2 p-3 flex items-center font-semibold text-gray-200">DueDate:</label>

                  <input
                    type="date"
                    name="dueDate"
                    value={formik.values.dueDate}
                    onChange={formik.handleChange}
                    placeholder="Duedate"
                    className={`${inputClass} w-full`}
                  />
                </div>

                <h2 className="text-lg font-bold mb-4">
                  1.Basic Information
                </h2>

                <div className="
                     bg-white/5
                     border border-white/10
                     rounded-2xl
                     p-4
                     mb-3">

                  <div className="grid md:grid-cols-3 gap-4">

                    <div>

                      <label className="text-m gap-2 p-2 flex items-center font-semibold text-gray-200">Client Name</label>

                      <input type="text"
                        name="clientName"
                        placeholder="Client Name"
                        value={formik.values.clientName}
                        onChange={formik.handleChange}
                        className={`${inputClass} w-full`}
                      />
                    </div>

                    <div>

                      <label className="text-m gap-2 p-2 flex items-center font-semibold text-gray-200">Client Address</label>

                      <input type="text"
                        name="address"
                        placeholder="Client Address"
                        value={formik.values.address}
                        onChange={formik.handleChange}
                        className={`${inputClass} w-full`}
                      />
                    </div>

                    <div>

                      <label className="text-m gap-2 p-2 flex items-center font-semibold text-gray-200">Date Format</label>

                      <input type="text"
                        placeholder="Date Format"
                        name="Date"
                        className={`${inputClass} w-full`}
                      />
                    </div>

                  </div>
                </div>

                <h2 className="text-xl font-bold mb-3 mt-4">
                  2. Add Goods/Services
                </h2>

                <div className="bg-slate-850 no-print p-3 border border-white/10 rounded-2xl">

                  <button
                    type="button"
                    onClick={addItem}
                    className="
                    bg-green-600
                    hover:bg-green-700 
                    hover:scale-105
                    transition
                    duration-300
                    px-5
                    py-2
                    mt-2
                    p-3
                    rounded-2xl 
                    font-semibold 
                    rounded-lg 
                    mb-4">

                    +Add Goods

                  </button>

                  <div className="bg-salte-700
                  border border-white/10
                  rounded-lg 
                  px-3 
                  py-2">

                    <div className="grid grid-cols-14 bg-slate-800 border border-gray-600 rounded-xl gap-5 items-center py-3 px-6 mt-3 font-semibold text-gary-400">

                      <div className="col-span-5 text-center">Description</div>
                      <div className="col-span-2 text-center">Qty</div>
                      <div className="col-span-2 text-center">Unit Price</div>
                      <div className="col-span-3 text-center">Amount</div>
                      <div className="col-span-1 text-center">Action</div>
                    </div>
                  </div>
                </div>

                {formik.values.items.map((item, index) => (

                 <div key={index}
                    className ="grid grid-cols-12 gap-4 items-center border border-slate-700 rounded-lg p-3 mb-3">
                  
                  <div className="col-span-4 font-semibold flex justify-center items-center">
                  
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => formik.setFieldValue(`items[${index}].description`, e.target.value)}
                        className={`${inputClass} w-full`}
                      />
                    </div>
                    
                    <div className="col-span-2 font-semibold flex justify-center items-center">
                    
                      <input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(e) => {
                          const value = Math.max(0, Number(e.target.value));
                          formik.setFieldValue(`items[${index}].quantity`, value);
                        }}
                        className={`${inputClass} w-full`}
                      />
                    </div>

                    <div className="col-span-2 font-semibold flex justify-center items-center">
                    
                      <input
                        type="number"
                        min="0"
                        value={item.unitRate}
                        onChange={(e) => {
                          const value = Math.max(0, Number(e.target.value));
                          formik.setFieldValue(`items[${index}].unitRate`, value);
                        }}

                        className={`${inputClass} w-full`}
                      />
                    </div>

                    <div className="font-semibold col-span-2 flex justify-center items-center">
                      {(item.quantity * item.unitRate).toLocaleString("en-IN")}
                    </div>

                    <div className="col-span-1 flex justify-center items-center">
                    
                      <button
                        type="button"
                        onClick={() => deleteItem(index)}
                        className="text-red-500 hover:text-red-700 transition ml-3"><FaTrash /></button>
                    </div>
                  </div>

                ))}

                <div className="flex justify-end mt-5">

                  <div className="w-72 bg-slate-800 p-4 rounded-2xl text-right text-gray-300 font-semibold space-y-1 shadow-xl">

                    <div className="flex justify-between mb-3">

                      <span>Subtotal</span>
                      <span>Amount: {subtotal.toLocaleString("en-IN")} </span>

                    </div>

                    <div className="flex justify-between mb-3">

                      <span>Tax (18%)</span>
                      <span> Amount: {tax.toLocaleString("en-IN")}</span>

                    </div>

                    <div className="border-t border-gray-600 pt-3">

                      <div className="
                       flex 
                       justify-between
                       bg-slate-700
                       border border-slate-700
                       rounded-2xl
                       p-2
                       w-60
                       shadow-xl
                       text-xl 
                       font-bold">

                       <span>Total</span>
                      <span> {grandTotal.toLocaleString("en-IN")} /-</span>

                      </div>
                    </div>

                  </div>
                </div>

                <div className="flex no-print justify-end mt-2">
                  
                  <div className="text-center">
                  
                    <div className="border-b border-gray-400 w-48 mb-2"></div>
                  
                    <p className="text-xl">Authorized Signature</p>
                  
                  </div>
                </div>


                <div
                  ref={buttonRef}
                  className="flex no-print justify-end">

                  <button
                    type="button"
                    onClick={generatePDF}
                    className="
                    w-full
                    mt-3
                    bg-blue-600
                    text-white
                    transition
                    duration-300
                    px-8 
                    py-4 
                    font-bold 
                    hover:bg-blue-700
                    border border-black 
                    rounded-xl">
                    Generate Invoice
                  </button>
                </div>

                <div className="text-center">
                  
                  <p className="text-green-400 text-lg font-semibold">
                    Thankyou for your business!
                  </p>
                
                </div>

                <p className="text-center text-sm text-slate-400 mt-8">
                  © 2026 Invoice Builder
                </p>

               </form>
             </div>

             </main>
         </div>

    </div>

         
      <div ref={printRef} style={{ position: "absolute", left: "-9999px", background: "white", color: "black", padding: "40px", width: "1050px" }}>
        
        <h1 style={{ textAlign: "center", fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>VAT Invoice No. 4/2026</h1>
        
        <div style={{ marginBottom: "16px" }}>
        
          <p><strong>Invoice Number:</strong> {formik.values.invoiceNumber}</p>
          <p><strong>Invoice Date:</strong> {formik.values.invoiceDate}</p>
          <p><strong>Due Date:</strong> {formik.values.dueDate}</p>
        
      </div>
       
        <div style={{ marginBottom: "16px" }}>
          
          <p><strong>Client Name:</strong> {formik.values.clientName}</p>
          <p><strong>Address:</strong> {formik.values.address}</p>
      
        </div>
      
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
        
           <thead>
           <tr style={{ background: "#f3f4f6" }}>
    
              <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Description</th>
              <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>Qty</th>
              <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>Unit Price</th>
              <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>Amount</th>
    
            </tr>
             </thead>
          
           <tbody>
            {formik.values.items.map((item, index) => (
          
              <tr key={index}>
                <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.description}</td>
                <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>{item.quantity}</td>
                <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>{item.unitRate}</td>
                <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>{(item.quantity * item.unitRate).toLocaleString("en-IN")}</td>
              </tr>
          
            ))
            }

          </tbody>
        
       </table>

        <div style={{ textAlign: "right", marginBottom: "20px" }}>
        
           <p><strong>Subtotal:</strong> {subtotal.toLocaleString("en-IN")}</p>
           <p><strong>Tax (18%):</strong> {tax.toLocaleString("en-IN")}</p>
           <p style={{ fontSize: "20px", fontWeight: "bold" }}>Total: {grandTotal.toLocaleString("en-IN")} /-</p>
        
        </div>
        
         <div style={{ textAlign: "right", marginTop: "40px" }}>
        
          <div style={{ borderTop: "1px solid black", width: "200px", marginLeft: "auto", paddingTop: "8px" }}>
        
            <p>Authorized Signature</p>
        
          </div>
        
        </div>
        
        <p style={{ textAlign: "center", marginTop: "20px", color: "gray" }}>Thank you for your business!</p>
        <p style={{ textAlign: "center", color: "gray" }}>© 2026 Invoice Builder</p>
      
      </div>


    </>
  );
}

export default App;
