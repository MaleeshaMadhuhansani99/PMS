"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createOrganization } from "@/src/store/slices/orgSlice";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";

export default function RegisterOrganizationPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    organizationName: "",
    address: "",
    province: "",
    country: "",
    employeeCount: "",
  });

  const {
  loading,
  success,
  error: apiError,
  organizationId,
} = useAppSelector(
  (state) => state.organization
);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error when user starts entering the field
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleRegisterOrganization = async () => {
    const newErrors: Record<string, string> = {};

    if (!formData.organizationName.trim()) {
      newErrors.organizationName =
        "Organization name is required.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (!formData.province.trim()) {
      newErrors.province = "Province is required.";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required.";
    }

    if (!formData.employeeCount.trim()) {
      newErrors.employeeCount =
        "Employee count is required.";
    }

    // if (!formData.adminEmail.trim()) {
    //   newErrors.adminEmail =
    //     "Admin email address is required.";
    // }

    setErrors(newErrors);

    // Stop if there are validation errors
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
    await dispatch(
      createOrganization({
        name: formData.organizationName,
        address: formData.address,
        province: formData.province,
        country: formData.country,
        employeeCount: Number(formData.employeeCount)
      })
    ).unwrap();

    router.push("/auth/login");

      router.push("/auth/login");
    } catch (error) {
      console.error(
        "Error during registration:",
        error
      );
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#f3b2f5]">
      <div className="w-1/3 bg-[#f7d4fa] p-6 rounded-xl shadow-2xl">
        <h1 className="text-xl font-bold mb-4 text-[#6e2169]">
          Register Organization
        </h1>

        {/* Organization Name */}
        <label className="block mb-2 text-[#6e2169]">
          Organization Name
        </label>

        <input
          name="organizationName"
          value={formData.organizationName}
          onChange={handleChange}
          className="w-full border p-2 mb-1 text-[#6e2169]"
          placeholder="Enter Organization Name..."
        />

        {errors.organizationName && (
          <p className="text-red-600 text-sm mb-3">
            {errors.organizationName}
          </p>
        )}

        {/* Address */}
        <label className="block mb-2 text-[#6e2169]">
          Address
        </label>

        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="w-full border p-2 mb-1 text-[#6e2169]"
          placeholder="Enter Address..."
        />

        {errors.address && (
          <p className="text-red-600 text-sm mb-3">
            {errors.address}
          </p>
        )}

        {/* Province */}
        <label className="block mb-2 text-[#6e2169]">
          Province
        </label>

        <input
          name="province"
          value={formData.province}
          onChange={handleChange}
          className="w-full border p-2 mb-1 text-[#6e2169]"
          placeholder="Enter Province..."
        />

        {errors.province && (
          <p className="text-red-600 text-sm mb-3">
            {errors.province}
          </p>
        )}

        {/* Country */}
        <label className="block mb-2 text-[#6e2169]">
          Country
        </label>

        <input
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="w-full border p-2 mb-1 text-[#6e2169]"
          placeholder="Enter Country..."
        />

        {errors.country && (
          <p className="text-red-600 text-sm mb-3">
            {errors.country}
          </p>
        )}

        {/* Employee Count */}
        <label className="block mb-2 text-[#6e2169]">
          Employee Count
        </label>

        <input
          name="employeeCount"
          value={formData.employeeCount}
          onChange={handleChange}
          type="number"
          min="1"
          className="w-full border p-2 mb-1 text-[#6e2169]"
          placeholder="Enter Employee Count..."
        />

        {errors.employeeCount && (
          <p className="text-red-600 text-sm mb-3">
            {errors.employeeCount}
          </p>
        )}

        <button
          type="button"
          onClick={handleRegisterOrganization}
          className="w-full bg-blue-600 text-white p-2 rounded mb-3 hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Create Organization
        </button>
      </div>
    </div>
  );
}