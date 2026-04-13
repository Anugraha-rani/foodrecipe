import React from 'react'
import { useFormik } from "formik";
import * as Yup from "yup";

function Order() {
  
    const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      quantity: 1,
      notes: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().min(3, "Too short").required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Must be 10 digits")
        .required("Required"),
      address: Yup.string().required("Required"),
      foodItem: Yup.string().required("Required"),
      quantity: Yup.number().min(1).required("Required"),
    }),
    onSubmit: (values) => {
      console.log("Order Submitted:", values);
      alert("Order placed successfully!");
    },
  });
  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Order Now</h2>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-control mb-2"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm">{formik.errors.name}</p>
            )}
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control mb-2"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm">{formik.errors.email}</p>
            )}
          </div>
          <div>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              className="form-control mb-2"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-500 text-sm">{formik.errors.phone}</p>
            )}
          </div>
          <div>
            <textarea
              name="address"
              placeholder="Delivery Address"
              className="w-full border p-2 rounded"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.address}
            />
            {formik.touched.address && formik.errors.address && (
              <p className="text-red-500 text-sm">{formik.errors.address}</p>
            )}
          </div>
          <div>
            <input
              type="number"
              name="quantity"
              min="1"
              className="form-control mb-2"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.quantity}
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <p className="text-red-500 text-sm">{formik.errors.quantity}</p>
            )}
          </div>
          <div>
            <textarea
              name="notes"
              placeholder="Additional Notes (optional)"
             className="form-control mb-2"
              onChange={formik.handleChange}
              value={formik.values.notes}
            />
          </div>
          <button  type="submit" className="btn btn-warning ">
            Place Order
          </button>
        </form>
      </div>
    </div>
  )
}

export default Order