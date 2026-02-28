// lib/sms.ts - 솔라피(Solapi) 연동 유틸
// 실제 환경에서는 'coolsms-node-sdk' 등을 사용합니다.

export async function sendBookingConfirmation(params: {
    phone: string;
    customerName: string;
    serviceName: string;
    staffName: string;
    startTime: Date;
}) {
    const { phone, customerName, serviceName, staffName, startTime } = params;
    const timeStr = startTime.toLocaleString("ko-KR");

    console.log(`[SMS 발송] ${phone}님: ${customerName}님, ${timeStr}에 ${staffName} 담당자에게 ${serviceName} 예약이 완료되었습니다.`);

    // TODO: 실제 솔라피 API 호출 로직 추가
    // const messageService = new msgstack(apiKey, apiSecret);
    // await messageService.sendOne({ ... });
}

export async function sendBookingCancellation(params: {
    phone: string;
    customerName: string;
    serviceName: string;
    startTime: Date;
    refundAmount?: number;
}) {
    const { phone, customerName, serviceName, startTime, refundAmount } = params;
    const timeStr = startTime.toLocaleString("ko-KR");
    const refundStr = refundAmount ? ` (${refundAmount.toLocaleString()}원 환불 완료)` : "";

    console.log(`[SMS 발송] ${phone}님: ${customerName}님, ${timeStr} 예약이 취소되었습니다.${refundStr}`);
}

export async function sendBookingReminder(params: {
    phone: string;
    customerName: string;
    serviceName: string;
    startTime: Date;
}) {
    const { phone, customerName, serviceName, startTime } = params;
    const timeStr = startTime.toLocaleString("ko-KR", { hour: "numeric", minute: "numeric" });

    console.log(`[SMS 발송] ${phone}님: ${customerName}님, 잠시 후 ${timeStr}에 예약이 있습니다. 늦지 않게 방문해 주세요.`);
}
