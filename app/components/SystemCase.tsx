export default function SystemCase() {
  return (
    <div className="system-case">
      <div className="architecture-panel">
        <p className="kicker">Request to durable outcome</p>
        <ol className="architecture-flow">
          <li>
            <span>01</span>
            <div>
              <h3>React checkout</h3>
              <p>Collect intent, calculate clearly and expose useful recovery states.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>API validation</h3>
              <p>Re-check identity, inputs, pricing assumptions and business rules.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Inventory + database</h3>
              <p>Coordinate stock reservations and order state at trusted boundaries.</p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <h3>Payment + events</h3>
              <p>Connect the payment result to durable orders and notifications.</p>
            </div>
          </li>
        </ol>
      </div>
      <div className="decision-panel">
        <p className="kicker">How I’d handle a lost connection</p>
        <div>
          <h3>Check payment status first</h3>
          <p>A missing confirmation screen doesn’t mean the payment failed. I’d check the payment provider’s status on the server before offering a retry.</p>
        </div>
        <div>
          <h3>Protect against duplicates</h3>
          <p>I’d use the original order ID to ensure a repeated payment notification can’t deduct stock twice.</p>
        </div>
        <div>
          <h3>Give the shopper a way back</h3>
          <p>While confirmation is pending, I’d show the order reference and a link to check its status in order history.</p>
        </div>
      </div>
    </div>
  );
}
