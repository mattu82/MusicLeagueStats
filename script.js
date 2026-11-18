const allowPaint = () => new Promise(resolve => setTimeout(resolve, 0));

async function sortTable(t,n) {
    var table, rows, switching, i, x, y, shouldSwitch, dir, switchcount = 0, maxi = 0;
    table = document.getElementById(t);

    for (hn = 0; hn <= 9; hn++) {
        hntemp = document.getElementById(t +"h" + hn);
        if (hntemp) {
            if (hntemp.textContent.endsWith(" 🔼") || hntemp.textContent.endsWith(" 🔽")) {
                hntemp.textContent = hntemp.textContent.slice(0, -3);
            }
        }
    }



    header = document.getElementById(t + "h" + n);
    temp = header.textContent;
    //header.textContent = "SORTING";
    //await allowPaint();
    lastupdate = Date.now();


    switching = true;
    //Set the sorting direction to ascending:
    dir = "asc";
    /*Make a loop that will continue until
    no switching has been done:*/
    while (switching) {
        //start by saying: no switching is done:
        switching = false;
        rows = table.rows;
        /*Loop through all table rows (except the
        first, which contains table headers):*/
        for (i = 1; i < (rows.length - 1); i++) {
            //start by saying there should be no switching:
            shouldSwitch = false;
            /*Get the two elements you want to compare,
            one from current row and one from the next:*/
            x = rows[i].getElementsByTagName("TD")[n];
            y = rows[i + 1].getElementsByTagName("TD")[n];
            /*check if the two rows should switch place,
            based on the direction, asc or desc:*/
            if (dir == "asc") {
                if ((x.dataset.sortvalue.toLowerCase() || x.textContent.toLowerCase()) > (y.dataset.sortvalue.toLowerCase() || y.textContent.toLowerCase())) {
                    //if so, mark as a switch and break the loop:
                    shouldSwitch = true;
                    break;
                }
            } else if (dir == "desc") {
                if ((x.dataset.sortvalue.toLowerCase() || x.textContent.toLowerCase()) < (y.dataset.sortvalue.toLowerCase() || y.textContent.toLowerCase())) {
                    //if so, mark as a switch and break the loop:
                    shouldSwitch = true;
                    break;
                }
            }
        }

        if (i > maxi) {
            maxi = i;

            if (Date.now() - lastupdate > 1000) {
                header.textContent = ((maxi/rows.length)**2*100).toFixed(0) + "%";
                await allowPaint();
                lastupdate = Date.now();
            }
        }

        if (shouldSwitch) {
            /*If a switch has been marked, make the switch
            and mark that a switch has been done:*/
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
            //Each time a switch is done, increase this count by 1:
            switchcount++;
        } else {
            /*If no switching has been done AND the direction is "asc",
            set the direction to "desc" and run the while loop again.*/
            if (switchcount == 0 && dir == "asc") {
                dir = "desc";
                switching = true;
                maxi = 0;
            }
        }
    }

    if (dir == "asc") { temp += " 🔼"; } else { temp += " 🔽"; }

    header.textContent = temp;
}