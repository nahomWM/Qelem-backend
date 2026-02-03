export const togglePaymentApproval = (students, studentId, paymentId, approve) => {
  return students.map((s) => {
    if (s.id !== studentId) return s;

    const updatedPayments = s.paymentHistory.map((p) =>
      p.id === paymentId ? { ...p, status: approve ? "approved" : "disapproved" } : p
    );

    const payment = s.paymentHistory.find((p) => p.id === paymentId);

    // FIRST PAYMENT LOGIC
    if (payment?.isFirstPayment) {
      // If student is still pending and first payment approved → register
      if (s.registrationStatus === "pending" && approve) {
        return {
          ...s,
          registrationStatus: "registered",
          paymentStatus: "eligiable",
          paymentHistory: updatedPayments,
        };
      }

      // Otherwise (student already registered or disapproved) → just update payment status
      const newPaymentStatus = approve ? "eligiable" : "not eligiable";
      return {
        ...s,
        paymentStatus: newPaymentStatus,
        paymentHistory: updatedPayments,
      };
    }

    // OTHER PAYMENTS → update status only
    return { ...s, paymentHistory: updatedPayments };
  });
};
