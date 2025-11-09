import React from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

export default function BarGraph({ expenses }) {


    // Group expenses by month
    const monthlyTotals = expenses.reduce((acc, exp) => {
        if (!exp.date) return acc; // skip if date missing

        const dateObj = new Date(exp.date);
        const month = dateObj.toLocaleString("default", { month: "short" }); // Jan, Feb, Mar...

        if (!acc[month]) {
            acc[month] = 0;
        }
        acc[month] += exp.amount;

        return acc;
    }, {});

    // Convert to array format for Recharts

    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const data = monthOrder.map(month => ({
        month,
        total: monthlyTotals[month] || 0
    }));

    return (

        <div style={{ width: "100%", height: "300px" }}>
            <BarChart
                width={483}
                height={350}
                data={data}
                barSize={40}
                margin={{ top: 20, right: 20, left: 0, bottom: 20 }} >

                <CartesianGrid vertical={false} horizontal={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} /> {/* ✅ X-axis shows months */}
                <YAxis hide />
                <Tooltip />
                {/* background track */}
                <Bar dataKey="track" fill="#e9ecf1" radius={0} />

                {/* expense graph color */}
                <Bar dataKey="total" fill="#344bfd" radius={0} />


            </BarChart>
        </div>


    );
}
