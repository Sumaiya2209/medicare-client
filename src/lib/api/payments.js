const baseUrl = "";

async function readErrorMessage(res, fallback) {
  try {
    const data = await res.json();
    return data?.message || data?.reason || data?.error || fallback;
  } catch {
    try {
      return (await res.text()) || fallback;
    } catch {
      return fallback;
    }
  }
}

export const createPaymentIntent = async (appointmentId, amount) => {
  const res = await fetch(`${baseUrl}/api/payments/create-intent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ appointmentId, amount }),
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res, "Failed to create payment intent"));
  }
  return res.json();
};

export const confirmPayment = async (appointmentId, transactionId) => {
  const res = await fetch(`${baseUrl}/api/appointments/${appointmentId}/payment`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ transactionId }),
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res, "Failed to confirm payment"));
  }
  return res.json();
};

export const getPatientPayments = async (patientId) => {
  const res = await fetch(
    `${baseUrl}/api/payments/patient/${patientId}`,
    { credentials: "include" }
  );
  if (!res.ok) {
    throw new Error(await readErrorMessage(res, "Failed to fetch payment history"));
  }
  return res.json();
};