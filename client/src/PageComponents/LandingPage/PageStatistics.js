import React from "react";
import { Grid} from "semantic-ui-react";
import { TopBorderedGrid } from "../../Components/Grids/Grids";

/*
Function name: PAGESTATISTICS
Author: SURBHI N
Last Updated: 24.04.2020
Description: PAGE STATISTICS COMPONENT
Parameters: -
*/
export default function PageStatistics() {
    return (
            <TopBorderedGrid padded columns={5} >
                <Grid.Row  textAlign='center'>
                    <Grid.Column>
                        <b> LOREM IPSUM</b>
                        <h1>00%</h1>
                    </Grid.Column>
                    <Grid.Column>
                        <b> LOREM IPSUM</b>
                        <h1>00%</h1>
                    </Grid.Column>
                    <Grid.Column>
                        <b> LOREM IPSUM</b>
                        <h1>00%</h1>
                    </Grid.Column>
                    <Grid.Column>
                        <b> LOREM IPSUM</b>
                        <h1>00%</h1>
                    </Grid.Column>
                    <Grid.Column>
                        <b> LOREM IPSUM</b>
                        <h1>00%</h1>
                    </Grid.Column>
                </Grid.Row>
            </TopBorderedGrid>
    );
}
