import Card from "./Card";

function Mobiles()
{
    return(
        <>
            <h1>Mobiles</h1>
            <div className="parent">
            <Card name = "Sam🐚" image  = "https://imgs.search.brave.com/0w-qYMHWogKhKhNs9mXUPdmKupf4N678b7cCGxAsAFk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaGluZHVzdGFu/dGltZXMuY29tL3Rl/Y2gvaHRtb2JpbGU0/L3NhbXN1bmctZ2Fs/YXh5LXMyNi11bHRy/YS9pbWFnZXMvNzFS/TExuOVJaeEwuLVNM/MTUwMC0uanBnP2lt/cG9saWN5PW5ldy1o/dC0yMDIxMDExMiZ3/aWR0aD01MDAmaGVp/Z2h0PTUwMA" price  = "₹1,20,000"/>
            <Card name = "👁️Phone" image = "https://imgs.search.brave.com/hDU5Npa0-JFIIGp7MBa46rqfeU6k2zxBVS8bOCorp_s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFQdkNiUFZDRUwu/anBn" price = "₹3,00,000"/>
            <Card name = "No🔑ia" image = "https://imgs.search.brave.com/TKsM5KyiHsVjhcXjn13-rCwLbH4Nof32kQ6QDGYAvyM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL2lt/YWdlcy9nL1ZCVUFB/ZVN3YmJWcUt0Tkkv/cy1sMTIwMC53ZWJw" price = "₹10,00,000"/>
            </div>
        </>
    )
}

export default Mobiles