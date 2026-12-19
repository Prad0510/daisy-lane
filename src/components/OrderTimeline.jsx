
import { Check, Package, Warehouse, Truck, Home } from "lucide-react";

const trackingStages = [
    {
        title: "Order placed",
        description: "Your order has been successfully confirmed.",
        icon: Check,
    },
    {
        title: "Processing at warehouse",
        description: "Your items are being packed with care.",
        icon: Warehouse,
    },
    {
        title: "Shipped / Dispatched",
        description: "Your parcel has left our warehouse.",
        icon: Package,
    },
    {
        title: "Out for delivery",
        description: "Your parcel is on its way to you.",
        icon: Truck,
    },
    {
        title: "Delivered",
        description: "Your Daisy Lane favourites have arrived!",
        icon: Home,
    },
];

function OrderTimeline({ currentStage = 0 }) {
    return (
        <section className="order-timeline">
            <div className="timeline-heading">
                <div>
                    <p className="timeline-eyebrow">THE JOURNEY BEGINS</p>
                    <h2>Track your order</h2>
                </div>
                <span className="timeline-status">
                    {trackingStages[currentStage].title}
                </span>
            </div>

            <div className="timeline-list">
                {trackingStages.map((stage, index) => {
                    const Icon = stage.icon;
                    const completed = index <= currentStage;
                    const active = index === currentStage;

                    return (
                        <div
                            className={`timeline-step ${completed ? "completed" : ""} ${active ? "active" : ""}`}
                            key={stage.title}
                        >
                            <div className="timeline-marker">
                                <Icon size={17} />
                            </div>

                            <div className="timeline-content">
                                <h3>{stage.title}</h3>
                                <p>{stage.description}</p>

                                {active && (
                                    <span className="timeline-current">
                                        CURRENT STATUS
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default OrderTimeline;
