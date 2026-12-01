import { business } from '../data/business'

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${business.whatsapp}?text=${encoded}`
}

export function productEnquiryMessage(product) {
  const mrpLine =
    product.mrp != null
      ? `Exide Care MRP: ₹${Number(product.mrp).toLocaleString('en-IN')}`
      : ''

  return `Hello Maruti Nandan Auto Sale,

I want to enquire about this Exide battery:

Product: ${product.name}
Category: ${product.category}
${product.series ? `Series: ${product.series}` : ''}
${product.modelCode ? `Model: ${product.modelCode}` : ''}
${mrpLine}

Please share current price and availability.`
}

export function generalEnquiryMessage(topic = 'Exide batteries') {
  return `Hello Maruti Nandan Auto Sale,

I want to ask about ${topic}.

Please share details.`
}

export function vehicleEnquiryMessage({ vehicleType, brand, model, fuelType }) {
  return `Hello Maruti Nandan Auto Sale,

I need an Exide battery for my vehicle:

Vehicle type: ${vehicleType || 'N/A'}
Brand: ${brand || 'N/A'}
Model: ${model || 'N/A'}
${fuelType ? `Fuel: ${fuelType}` : ''}

Please suggest suitable options with price and stock.`
}

export function contactFormMessage({ name, mobile, requirement, message }) {
  return `Hello Maruti Nandan Auto Sale,

Website enquiry:

Name: ${name}
Mobile: ${mobile}
Requirement: ${requirement}
Message: ${message}

Please call or WhatsApp back.`
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}
