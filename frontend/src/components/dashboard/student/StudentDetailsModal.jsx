import { Modal } from "../common/ui/modal";

const StudentDetailsModal = ({
  isOpen,
  onClose,
  student,
  onTogglePaymentApproval,
}) => {
  if (!student) return null;

  const payments = student.paymentHistory || student.payments || [];

  // Helper for status badge colors
  const getStatusStyles = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700 border-green-200";
      case "pending":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "rejected":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-4xl p-0 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
        <h2 className="text-xl font-bold text-gray-800">
          Payment History
        </h2>
        <p className="text-sm text-gray-500">{student.fullName}</p>
      </div>

      <div className="p-6">
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <th className="px-4 py-3 font-semibold">Due Date</th>
                <th className="px-4 py-3 font-semibold">Plan</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold text-center">Receipt</th>
                <th className="px-4 py-3 font-semibold text-center">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {payments.length > 0 ? (
                payments.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 text-sm text-gray-700 font-medium">
                      {p.dueDate || "-"}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700 font-medium">
                      {p.plan ? `${p.plan} Month` : "-"}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900 font-bold">
                      {p.amount != null ? `$${p.amount.toLocaleString()}` : "-"}
                    </td>
                    <td className="px-4 py-4 text-sm text-center">
                      {p.receipt ? (
                        <a
                          href={p.receipt}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          View
                          <svg
                            className="w-4 h-4 ml-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusStyles(
                          p.status
                        )}`}
                      >
                        {p.status || "-"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          disabled={p.status === "approved"}
                          onClick={() =>
                            onTogglePaymentApproval(student.id, p.id, true)
                          }
                          className="px-3 py-1.5 text-xs font-medium rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-700 hover:border-green-200 disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-gray-700 transition-all shadow-sm"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            onTogglePaymentApproval(student.id, p.id, false)
                          }
                          className="px-3 py-1.5 text-xs font-medium rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-all shadow-sm"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-gray-400">
                    No payments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer / Close area */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
        >
          Close
        </button>
      </div>
    </Modal>
  );
};

export default StudentDetailsModal;
