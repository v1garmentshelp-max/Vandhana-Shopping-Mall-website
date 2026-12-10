type ReturnShipment = {
  status: string;
  awb?: string;
  courier_name?: string;
  cancelled_at?: string;
  reassigned_at?: string;
  pending_action?: string;
  pickup_requested_at?: string;
  updated_at?: string;
};
export default function ReturnShipmentStatus({shipment}:{shipment:ReturnShipment}) {
  const cancelled=!!shipment.cancelled_at || /^(RETURN[ _])?CANCELLED$|^(RETURN[ _])?CANCELED$/i.test(shipment.status);
  let message='The store is arranging your return pickup.';
  if(shipment.pending_action==='CANCEL')message='The store is confirming cancellation of the current pickup. Your return request remains active.';
  else if(shipment.pending_action==='REASSIGN')message='The store is updating return collection arrangements.';
  else if(cancelled)message='The previous pickup was cancelled. The store will arrange a replacement pickup for your approved return.';
  else if(/^(RETURN[ _])?DELIVERED$|^(RETURN[ _])?REACHED WAREHOUSE$/i.test(shipment.status))message='The return reached the store. Refund processing follows receipt and inspection.';
  else if(/OUT[ _]FOR[ _]PICKUP/i.test(shipment.status))message='Return collection is in progress. Keep the item ready.';
  else if(/ERROR|EXCEPTION|FAILED|RESCHEDULED|NOT[ _]ATTEMPTED/i.test(shipment.status))message='The store is reviewing your return collection.';
  else if(shipment.pickup_requested_at)message='Return collection is being arranged.';
  return <div aria-label="Return pickup status">
    <p>{message}</p>
    
    {shipment.awb&&!cancelled&&!shipment.pending_action&&<p>Return tracking number: {shipment.awb}</p>}
    {shipment.reassigned_at&&!cancelled&&<p>Collection details updated {new Date(shipment.reassigned_at).toLocaleString('en-IN')}. Use the current tracking number for handover.</p>}
    {shipment.updated_at&&<p className="v1-commerce-muted">Last status update: {new Date(shipment.updated_at).toLocaleString('en-IN')}</p>}
  </div>;
}
