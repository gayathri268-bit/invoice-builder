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

      if (!invoiceRef.current) return;

      const dataUrl = await toPng(invoiceRef.current);

      const img = new Image();
      img.src = dataUrl;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [img.width, img.height],
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();

      img.onload = () => {

        const _pdfHeight = (img.height * pdfWidth) / img.width;

        pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, _pdfHeight);

        pdf.save(`Invoice-$ {formik.values.invoiceNumber || "001"}.pdf`);
      };
    }
    catch (error) {
      console.error(error);
      alert("Error creating PDF");
    }
  };

  const inputClass = `w-full bg-slate-900/80 flex justify-center border border-slate-600 Fh-12 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition`

  return (
    <>

      <div className=" flex min-h-screen bg-gray-900 text-white p-6 mb-8">
        <Sidebar />

        <div className="flex-1">
          <header className="h-20 bg-slate-900 border-b border-slate-700 flex justify-between items-center px-8 mb-10">
            <input
              type="text"
              placeholder="Search..."
              className="bg-slate-800 px-4 outline-none py-2 m-3 text-gray-300 rounded-xl focus-border-blue-500 rounded-r-xl w-80" />

            <div className="flex items-center gap-6">
              <button className="text-xlhover:text-blue-400 transition">🔔</button>
              <img
                src="httpps://i.pravatar.cc.45"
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

          <main className="bg-slate-800 flex-1 flex justify-center items-start rounded-2xl p-6 shadow-xl">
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
     p-10
     ">
                <h1 className="text-5xl font-bold mb-8 flex items-center justify-center tracking-wide">
                  VAT Invoice No. 4/2026 </h1>

                <h2 className="text-lg font-bold text-xl text-white mb-6 pb-2">
                  Invoice Details
                </h2>

                <div className=" grid md:grid-cols-3 gap-4 bg-gray-800 text-white mb-6">
                  <input
                    name="invoiceNumber"
                    value={formik.values.invoiceNumber}
                    onChange={formik.handleChange}
                    placeholder="Invoice Number"
                    className={`${inputClass} w-full`}
                  />

                  <input
                    type="date"
                    name="invoiceDate"
                    value={formik.values.invoiceDate}
                    onChange={formik.handleChange}
                    className={`${inputClass} w-full`}
                  />

                  <input
                    type="date"
                    name="dueDate"
                    value={formik.values.dueDate}
                    onChange={formik.handleChange}
                    className={`${inputClass} w-full`}
                  />
                </div>

                <h2 className="text-lg font-bold mb-6">
                  1.Basic Information
                </h2>
                <div className="
        bg-white/5
        border border-white/10
        rounded-2xl
        p-6
        mb-8">
                  <div className="grid md:grid-cols-3 gap-4">
                    <input type="text"
                      name="clientName"
                      placeholder="Client Name"
                      value={formik.values.clientName}
                      onChange={formik.handleChange}
                      className={`${inputClass} w-full`}
                    />

                    <input type="text"
                      name="address"
                      placeholder="Client Address"
                      value={formik.values.address}
                      onChange={formik.handleChange}
                      className={`${inputClass} w-full`}
                    />

                    <input type="date"
                      className={`${inputClass} w-full`}
                    />

                    <input type="text"
                      placeholder=" Date Format"
                      className={`${inputClass} w-full`}
                    />

                    <input type="date"
                      className={`${inputClass} w-full`}
                    />

                    <input type="date"
                      className={`${inputClass} w-full`}
                    />

                  </div>
                </div>

                <h2 className="text-xl font-bold mb-4 mt-6">
                  2. Add Goods/Services
                </h2>

                <div className="bg-slate-850 p-5 border border-white/10 rounded-2xl">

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
       p-5
       rounded-2xl 
       font-semibold 
       rounded-lg 
       mb-6">

                    +Add Goods

                  </button>

                  <div className="bg-salte-700
       border border-white/10
       rounded-lg 
       px-3 
       py-2">

                    <div className="grid grid-cols-14 bg-slate-800 border border-gray-600 rounded-xl gap-5 items-center py-3 px-6 mt-5 font-semibold text-gary-400">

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
                    className="grid grid-cols-12 gap-4 items-center border border-slate-700 rounded-lg p-3 mb-3">
                    <div className="col-span-4 font-semibold flex justify-center items-center">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => formik.setFieldValue(`items[${index}].quantity`, e.target.value)}
                        className={`${inputClass} w-full`}
                      />
                    </div>
                    <div className="col-span-2 font-semibold flex justify-center items-center">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => formik.setFieldValue(`items[${index}].quantity`, e.target.value)}
                        className={`${inputClass} w-full`}
                      />
                    </div>

                    <div className="col-span-2 font-semibold flex justify-center items-center">
                      <input
                        type="number"
                        value={item.unitRate}
                        onChange={(e) => formik.setFieldValue(`items[${index}].unitRate`, e.target.value)}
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



                <div className="flex justify-end mt-8">

                  <div className="w-72 bg-slate-800 p-6 rounded-2xl text-right text-gray-300 font-semibold space-y-1 shadow-xl">

                    <div className="flex justify-between mb-3">
                      <span>Subtotal</span>
                      <span> Amount:{subtotal.toLocaleString("en-IN")} </span>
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
        p-6
        w-60
        shadow-xl
        text-xl 
        font-bold">

                        <span>Total</span>
                        <span>Amount:{grandTotal.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="flex justify-end mt-10">
                  <div className="text-center">
                    <div className="border-b border-gray-400 w-48 mb-2"></div>
                    <p className="text-xl">Authorized Signature</p>
                  </div>
                </div>


                <div className="flex justify-end mt-6">
                  <button
                    type="button"
                    onClick={generatePDF}
                    className="
        w-full
        mt-8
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

                <div className="text-center mt-10">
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
    </>
  );
}

export default App;
