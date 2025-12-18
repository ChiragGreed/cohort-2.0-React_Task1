function navigation_bar() {
    var h3 = [
        React.createElement("h3", null, "About me"),
        React.createElement("h3", null, "Portfolio"),
        React.createElement("h3", null, "Services"),
        React.createElement("h3", null, "Blog")
    ];
    var logo = React.createElement("div", { className: "logo" }, "");
    var nav_left = React.createElement("div", { className: "nav_left" }, [logo, h3]);

    var h2 = React.createElement("h2", null, "Book A Call");
    var i = React.createElement("i", { className: "ri-arrow-right-up-line" }, "");
    var div = React.createElement("div", null, [h2, i]);
    var nav_right = React.createElement("div", { className: "nav_right" }, div);

    var nav = React.createElement("nav", null, [nav_left, nav_right]);

    return nav;

}


function content() {

    var sup = React.createElement("sup", null, "+");

    var div1_p = React.createElement("p", null, "Project completed");
    var div1_h2 = React.createElement("h2", null, [sup, "200"]);
    var div1 = React.createElement("div", null, [div1_h2, div1_p]);


    var div2_p = React.createElement("p", null, "Startup raised");
    var div2_h2 = React.createElement("h2", null, [sup, "50"]);
    var div2 = React.createElement("div", null, [div2_h2, div2_p]);
    var hero_txt_top = React.createElement("div", { className: "hero_txt_top" }, [div1, div2]);


    var bottom_h1 = React.createElement("h1", null, "Hello");
    var bottom_p = React.createElement("p", null, "— It's D.Nova a design wizerd");
    var hero_txt_bottom = React.createElement("div", { className: "hero_txt_bottom" }, [bottom_h1, bottom_p]);

    var hero_txt = React.createElement("div", { className: "hero_txt" }, [hero_txt_top, hero_txt_bottom]);


    var img = React.createElement("img", { src: "./image/subject.png" });
    var hero_img = React.createElement("div", { className: "hero_img" }, img);

    var scroll_p = React.createElement("p", null, "Scroll down");
    var i = React.createElement("p", { className: "ri-arrow-down-line" });

    var scroll = React.createElement("div", { className: "scroll" }, [scroll_p, i]);

    var cont = React.createElement("section", { id: "cont" }, [hero_txt, hero_img, scroll]);

    return cont;
}


function side_bar() {
    var p1 = React.createElement("p", null, "Product designer");
    var div = React.createElement("div", null, "");
    var p2 = React.createElement("p", null, "2024");
    var sidebar = React.createElement("section", { id: "sidebar" }, [p1, div, p2]);

    return sidebar;

}


var main = React.createElement("div", null, navigation_bar(), content(), side_bar());
var root = ReactDOM.createRoot(document.querySelector("main"));
root.render(main); 