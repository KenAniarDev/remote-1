import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Wrapper from "@/Wrapper";

const NewPawnModule = () => {
  const [formData, setFormData] = useState({
    borrowerName: "",
    idNumber: "",
    itemDescription: "",
    itemCategory: "jewelry",
    estimatedValue: "",
    condition: "good",
    loanAmount: "",
    duration: "1",
    termsAccepted: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      termsAccepted: checked,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.borrowerName &&
      formData.idNumber &&
      formData.itemDescription &&
      formData.estimatedValue &&
      formData.loanAmount &&
      formData.termsAccepted
    ) {
      const ref = `PW-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setReferenceNumber(ref);
      console.log("New Pawn Request:", formData);
      setSubmitted(true);
      setTimeout(() => {
        setFormData({
          borrowerName: "",
          idNumber: "",
          itemDescription: "",
          itemCategory: "jewelry",
          estimatedValue: "",
          condition: "good",
          loanAmount: "",
          duration: "1",
          termsAccepted: false,
        });
        setReferenceNumber("");
        setSubmitted(false);
      }, 3000);
    }
  };

  const interestRate = 2; // 2% per month
  const monthlyInterest =
    (parseFloat(formData.loanAmount) || 0) * (interestRate / 100);
  const totalPayback =
    (parseFloat(formData.loanAmount) || 0) +
    monthlyInterest * parseInt(formData.duration);

  return (
    <Wrapper>
      <div className="max-w-2xl">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-primary-400 mb-2">
            New Pawn Application
          </h2>
          {submitted ? (
            <div className="text-center py-8 bg-green-50 rounded-lg border border-green-200">
              <p className="text-2xl font-bold text-green-700 mb-2">
                ✓ Success!
              </p>
              <p className="text-gray-700 mb-1">
                Your pawn application has been received.
              </p>
              <p className="text-sm text-gray-600 mb-4">
                Reference: {referenceNumber}
              </p>
              <p className="text-lg font-semibold text-blue-700">
                Loan Amount: ₱{parseFloat(formData.loanAmount).toLocaleString()}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative space-y-6">
              {/* Borrower Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Borrower Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      name="borrowerName"
                      placeholder="Enter full name"
                      value={formData.borrowerName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      ID Number *
                    </label>
                    <Input
                      type="text"
                      name="idNumber"
                      placeholder="Driver's License / Passport"
                      value={formData.idNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Item Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Item Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Item Description *
                    </label>
                    <Input
                      type="text"
                      name="itemDescription"
                      placeholder="e.g., Gold necklace, smartphone, watch"
                      value={formData.itemDescription}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Item Category *
                      </label>
                      <select
                        name="itemCategory"
                        value={formData.itemCategory}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      >
                        <option value="jewelry">Jewelry</option>
                        <option value="electronics">Electronics</option>
                        <option value="gadgets">Gadgets & Mobile Phones</option>
                        <option value="bags">Bags & Accessories</option>
                        <option value="watches">Watches</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Condition *
                      </label>
                      <select
                        name="condition"
                        value={formData.condition}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      >
                        <option value="excellent">Excellent</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Estimated Value (₱) *
                    </label>
                    <Input
                      type="number"
                      name="estimatedValue"
                      placeholder="Enter estimated value"
                      value={formData.estimatedValue}
                      onChange={handleChange}
                      min="0"
                      step="100"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Loan Terms */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Loan Terms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Loan Amount (₱) *
                    </label>
                    <Input
                      type="number"
                      name="loanAmount"
                      placeholder="How much do you need?"
                      value={formData.loanAmount}
                      onChange={handleChange}
                      min="0"
                      step="100"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Max: ₱
                      {Math.min(
                        parseFloat(formData.estimatedValue) || 0,
                        100000,
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Duration (months) *
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="1">1 Month</option>
                      <option value="2">2 Months</option>
                      <option value="3">3 Months</option>
                      <option value="6">6 Months</option>
                      <option value="12">12 Months</option>
                    </select>
                  </div>
                </div>

                {/* Summary */}
                {formData.loanAmount && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700 mb-2">
                      Interest Rate:{" "}
                      <span className="font-semibold">
                        {interestRate}% per month
                      </span>
                    </p>
                    <p className="text-sm text-gray-700 mb-2">
                      Monthly Interest:{" "}
                      <span className="font-semibold">
                        ₱
                        {monthlyInterest.toLocaleString(undefined, {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </p>
                    <p className="text-lg text-gray-900 border-t pt-2 mt-2">
                      Total Payback Amount:{" "}
                      <span className="font-bold text-blue-700">
                        ₱
                        {totalPayback.toLocaleString(undefined, {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Loan Terms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Loan Amount (₱) *
                    </label>
                    <Input
                      type="number"
                      name="loanAmount"
                      placeholder="How much do you need?"
                      value={formData.loanAmount}
                      onChange={handleChange}
                      min="0"
                      step="100"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Max: ₱
                      {Math.min(
                        parseFloat(formData.estimatedValue) || 0,
                        100000,
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Duration (months) *
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="1">1 Month</option>
                      <option value="2">2 Months</option>
                      <option value="3">3 Months</option>
                      <option value="6">6 Months</option>
                      <option value="12">12 Months</option>
                    </select>
                  </div>
                </div>

                {/* Summary */}
                {formData.loanAmount && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700 mb-2">
                      Interest Rate:{" "}
                      <span className="font-semibold">
                        {interestRate}% per month
                      </span>
                    </p>
                    <p className="text-sm text-gray-700 mb-2">
                      Monthly Interest:{" "}
                      <span className="font-semibold">
                        ₱
                        {monthlyInterest.toLocaleString(undefined, {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </p>
                    <p className="text-lg text-gray-900 border-t pt-2 mt-2">
                      Total Payback Amount:{" "}
                      <span className="font-bold text-blue-700">
                        ₱
                        {totalPayback.toLocaleString(undefined, {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              {/* Terms & Conditions */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Terms & Conditions
                </h3>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="termsAccepted"
                    checked={formData.termsAccepted}
                    onCheckedChange={handleCheckboxChange}
                  />
                  <label
                    htmlFor="termsAccepted"
                    className="text-sm text-gray-700 cursor-pointer"
                  >
                    I agree to the pawn loan terms and conditions
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <Button type="submit" disabled={!formData.termsAccepted}>
                Submit Pawn Application
              </Button>
            </form>
          )}
        </Card>
      </div>
    </Wrapper>
  );
};

export default NewPawnModule;
